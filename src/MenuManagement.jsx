import React,{useEffect,useMemo,useState} from 'react';
import {Plus,Search,Pencil,Trash2,RotateCcw,ImagePlus,Save,X,Utensils,CheckCircle2,AlertCircle,Eye,EyeOff} from 'lucide-react';
import {useCommerce,inr} from './Commerce';
import {categories as starterGroups,itemId} from './menu';
import {foodPhoto,foodPhotoFallback,pinterestSearchUrl} from './foodPhotos';
import './menu-management.css';

const blank=()=>({name:'',category:starterGroups[0]||'Breakfast',price:'',priceType:'fixed',image:'',description:'',variantLabel:'',variantsText:'',active:true,sortOrder:0});
const labels=['','Flavour','Type','Preparation','Gravy','Size','Combo','Other'];

function imageToWebp(file){
 return new Promise((resolve,reject)=>{
  if(!file||!/^image\/(jpeg|png|webp)$/i.test(file.type)){reject(new Error('Choose a JPG, PNG or WebP image.'));return}
  if(file.size>12*1024*1024){reject(new Error('Please choose an image smaller than 12 MB.'));return}
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{
   try{
    const scale=Math.min(1,1100/img.width,850/img.height);
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.width*scale));
    canvas.height=Math.max(1,Math.round(img.height*scale));
    const context=canvas.getContext('2d');
    if(!context)throw new Error('This browser cannot process the selected image.');
    context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(img,0,0,canvas.width,canvas.height);
    let result=canvas.toDataURL('image/webp',0.78);
    if(result.length>1900000)result=canvas.toDataURL('image/webp',0.58);
    if(result.length>2050000)throw new Error('Image is still too large. Choose a smaller image.');
    resolve(result);
   }catch(error){reject(error)}finally{URL.revokeObjectURL(url)}
  };
  img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Could not read this image. Try another file.'))};
  img.src=url;
 });
}

function PhotoPreview({item,className=''}) {
 return <div className={'menu-item-photo '+className}><img src={foodPhoto(item||{})} alt={(item?.name||'Food item')+' photo'} loading="lazy" referrerPolicy="no-referrer" onError={e=>{const fallback=foodPhotoFallback(item);if(e.currentTarget.getAttribute('src')!==fallback)e.currentTarget.src=fallback}}/></div>;
}

const isOrderItem=item=>typeof item?.price==='number';

export default function MenuManagement(){
 const c=useCommerce();
 const[items,setItems]=useState([]);
 const[loading,setLoading]=useState(true);
 const[saving,setSaving]=useState(false);
 const[togglingId,setTogglingId]=useState('');
 const[confirmRemoveId,setConfirmRemoveId]=useState('');
 const[confirmPurgeHidden,setConfirmPurgeHidden]=useState(false);
 const[purgingHidden,setPurgingHidden]=useState(false);
 const[error,setError]=useState('');
 const[notice,setNotice]=useState('');
 const[search,setSearch]=useState('');
 const[groupFilter,setGroupFilter]=useState('All');
 const[statusFilter,setStatusFilter]=useState('all');
 const[editingId,setEditingId]=useState('');
 const[formOpen,setFormOpen]=useState(false);
 const[form,setForm]=useState(blank());
 const[customGroup,setCustomGroup]=useState(false);
 const[otherVariant,setOtherVariant]=useState('');
 const[imageBusy,setImageBusy]=useState(false);

 const orderItems=useMemo(()=>items.filter(isOrderItem),[items]);
 const activeOrderItems=useMemo(()=>orderItems.filter(i=>i.active!==false),[orderItems]);
 const hiddenOrderItems=useMemo(()=>orderItems.filter(i=>i.active===false),[orderItems]);
 const mrpItems=useMemo(()=>items.filter(i=>!isOrderItem(i)),[items]);
 const groups=useMemo(()=>[...new Set([...starterGroups,...items.map(i=>i.category).filter(Boolean)])].sort((a,b)=>a.localeCompare(b)),[items]);
 const orderGroupCount=useMemo(()=>new Set(activeOrderItems.map(i=>i.category).filter(Boolean)).size,[activeOrderItems]);
 const variantCount=useMemo(()=>orderItems.filter(i=>i.variants?.length).length,[orderItems]);

 const filtered=useMemo(()=>{
  const base=statusFilter==='mrp'?mrpItems:orderItems;
  const q=search.trim().toLowerCase();
  return base.filter(item=>{
   const matchesSearch=!q||[item.name,item.category,item.description,item.variantLabel,...(item.variants||[])].join(' ').toLowerCase().includes(q);
   const matchesGroup=groupFilter==='All'||item.category===groupFilter;
   const matchesStatus=statusFilter==='all'||statusFilter==='mrp'||(statusFilter==='active'?item.active!==false:item.active===false);
   return matchesSearch&&matchesGroup&&matchesStatus;
  });
 },[orderItems,mrpItems,search,groupFilter,statusFilter]);

 async function load({quiet=false}={}){
  if(!quiet)setLoading(true);
  try{
   const data=await c.api('/admin/menu-items');
   setItems(Array.isArray(data.items)?data.items:[]);
   setError('');
  }catch(e){setError(e.message)}
  finally{setLoading(false)}
 }
 useEffect(()=>{load()},[]);
 function setField(key,value){setForm(old=>({...old,[key]:value}))}
 function startAdd(){
  setEditingId('');setForm({...blank(),category:groups[0]||starterGroups[0]||''});
  setCustomGroup(false);setOtherVariant('');setNotice('');setError('');setFormOpen(true);
  document.getElementById('menu-item-form')?.scrollIntoView({behavior:'smooth',block:'start'});
 }
 function startEdit(item){
  setEditingId(item.id);
  const knownVariantLabel=labels.slice(0,-1).includes(item.variantLabel||'');
  setForm({name:item.name,category:item.category,price:typeof item.price==='number'?String(item.price):'',priceType:typeof item.price==='number'?'fixed':'mrp',image:item.image||'',description:item.description||'',variantLabel:knownVariantLabel?(item.variantLabel||''):(item.variantLabel?'Other':''),variantsText:(item.variants||[]).join(', '),active:item.active!==false,sortOrder:item.sortOrder||0});
  setCustomGroup(!groups.includes(item.category));
  setOtherVariant(knownVariantLabel?'':item.variantLabel||'');
  setError('');setNotice('');setFormOpen(true);
  document.getElementById('menu-item-form')?.scrollIntoView({behavior:'smooth',block:'start'});
 }
 function resetForm(){setEditingId('');setForm(blank());setCustomGroup(false);setOtherVariant('');setError('');setNotice('')}
 async function handleImage(file){
  if(!file)return;
  setImageBusy(true);setError('');
  try{const image=await imageToWebp(file);setField('image',image);setNotice('Image ready to save.')}
  catch(e){setError(e.message)}
  finally{setImageBusy(false)}
 }
 function useSuggestedImage(){
  const next=foodPhoto({name:form.name,category:form.category});
  setField('image',next);
  setNotice('Group photo selected. Save the food item to apply it.');
 }
 async function save(e){
  e.preventDefault();if(saving||imageBusy)return;
  const category=customGroup?form.category.trim():form.category;
  const price=form.priceType==='mrp'?null:Number(form.price);
  if(form.name.trim().length<2){setError('Enter a food item name.');return}
  if(!category||category.length<2){setError('Choose or enter a food group.');return}
  if(form.priceType!=='mrp'&&(!Number.isSafeInteger(price)||price<0||price>100000)){setError('Enter a valid price in rupees.');return}
  const variantLabel=form.variantLabel==='Other'?otherVariant.trim():form.variantLabel;
  const variants=form.variantsText.split(',').map(v=>v.trim()).filter(Boolean);
  if(variants.length&&!variantLabel){setError('Choose the dropdown label, such as Flavour or Type.');return}
  if(new Set(variants.map(v=>v.toLowerCase())).size!==variants.length){setError('Remove duplicate type/flavour options.');return}
  setSaving(true);setError('');setNotice('');
  const payload={name:form.name.trim(),category,price:form.priceType==='mrp'?'':price,image:form.image||foodPhoto({name:form.name,category}),description:form.description.trim(),variantLabel,variants,active:form.active,sortOrder:Number(form.sortOrder)||0};
  try{
   if(editingId)await c.api('/admin/menu-items/'+encodeURIComponent(editingId),payload);
   else await c.api('/admin/menu-items',payload);
   const successMessage=editingId?'Food item updated successfully.':'Food item added to the menu.';
   await load({quiet:true});
   await c.refreshMenu();
   resetForm();
   setNotice(successMessage);
  }catch(e){setError(e.message)}
  finally{setSaving(false)}
 }
 async function toggleVisibility(item){
  if(togglingId)return;
  const restoring=item.active===false;
  setTogglingId(item.id);setError('');setNotice('');
  try{
   if(restoring){
    await c.api('/admin/menu-items/'+encodeURIComponent(item.id),{name:item.name,category:item.category,price:typeof item.price==='number'?item.price:'',image:item.image,description:item.description||'',variantLabel:item.variantLabel||'',variants:item.variants||[],active:true,sortOrder:item.sortOrder||0});
   }else{
    await c.api('/admin/menu-items/'+encodeURIComponent(item.id)+'/delete',{});
   }
   await load({quiet:true});await c.refreshMenu();
   setNotice(restoring?`${item.name} is now active and shown on /#/order.`:`${item.name} is now hidden from /#/order.`);
  }catch(e){setError(e.message)}
  finally{setTogglingId('')}
 }
 async function removePermanently(item){
  if(togglingId)return;
  setTogglingId(item.id);setError('');setNotice('');
  try{
   await c.api('/admin/menu-items/'+encodeURIComponent(item.id)+'/remove',{});
   setConfirmRemoveId('');
   if(editingId===item.id)resetForm();
   await load({quiet:true});await c.refreshMenu();
   setNotice(`${item.name} was permanently removed from the menu.`);
  }catch(e){setError(e.message)}
  finally{setTogglingId('')}
 }
 async function purgeHiddenItems(){
  if(purgingHidden)return;
  setPurgingHidden(true);setError('');setNotice('');
  try{
   const res=await c.api('/admin/menu-items/purge-hidden',{});
   setConfirmPurgeHidden(false);
   await load({quiet:true});await c.refreshMenu();
   setNotice(`Removed ${res.removed||0} hidden food item${res.removed===1?'':'s'} permanently.`);
  }catch(e){setError(e.message)}
  finally{setPurgingHidden(false)}
 }
 return <section className="menu-manager">
  <div className="menu-manager-heading">
   <div><p className="eyebrow">AANCH · ONLINE ORDER CATALOGUE</p><h1>Menu <em>management.</em></h1><p>Synced directly with your <strong>/#/order</strong> menu — add dishes, update photos or prices, and show or hide items anytime.</p></div>
   <button className="button gold" onClick={startAdd}><Plus size={17}/> Add food item</button>
  </div>
  <div className="menu-manager-stats" role="group" aria-label="Online menu counts">
   <button type="button" className={'menu-stat-card'+(statusFilter==='all'?' selected':'')} onClick={()=>setStatusFilter('all')}><span>Total items</span><strong>{orderItems.length}</strong><small>Synced with /#/order</small></button>
   <button type="button" className={'menu-stat-card is-active'+(statusFilter==='active'?' selected':'')} onClick={()=>setStatusFilter('active')}><span>Active &amp; shown</span><strong>{activeOrderItems.length}</strong><small>Live on /#/order</small></button>
   <button type="button" className={'menu-stat-card is-hidden'+(statusFilter==='hidden'?' selected':'')} onClick={()=>setStatusFilter('hidden')}><span>Hidden items</span><strong>{hiddenOrderItems.length}</strong><small>Paused from /#/order</small></button>
   <div className="menu-stat-card"><span>Active groups</span><strong>{orderGroupCount}</strong><small>{groups.length} total groups</small></div>
   <div className="menu-stat-card"><span>With options</span><strong>{variantCount}</strong><small>Flavour / gravy dropdown</small></div>
  </div>
  <section className="menu-editor panel" id="menu-item-form">
   <div className="menu-editor-heading"><div><p className="eyebrow">{editingId?'EDIT MENU ITEM':'CATALOGUE EDITOR'}</p><h2>{editingId?'Update food item':'Add a food item'}</h2></div><button type="button" className="menu-editor-toggle" onClick={()=>setFormOpen(v=>!v)}>{formOpen?'Hide form':'Show form'}</button></div>
   {formOpen&&<form onSubmit={save} className="menu-editor-form">
    <div className="menu-form-grid">
     <label>Food item name <span>*</span><input required maxLength="120" value={form.name} onChange={e=>setField('name',e.target.value)} placeholder="e.g. Plain Dosa"/></label>
     <label>Group / category <span>*</span>
      {!customGroup?<select value={form.category} onChange={e=>{if(e.target.value==='__new__'){setCustomGroup(true);setField('category','')}else setField('category',e.target.value)}}>{groups.map(g=><option key={g} value={g}>{g}</option>)}<option value="__new__">+ Create new group…</option></select>:<div className="menu-custom-group"><input autoFocus value={form.category} onChange={e=>setField('category',e.target.value)} placeholder="Enter new group name"/><button type="button" onClick={()=>{setCustomGroup(false);setField('category',groups[0]||'')}}>Choose existing</button></div>}
     </label>
     <label>Price type<select value={form.priceType} onChange={e=>setField('priceType',e.target.value)}><option value="fixed">Fixed price (shown on /#/order)</option><option value="mrp">MRP / pay at counter only</option></select></label>
     <label>Price (₹) {form.priceType==='fixed'&&<span>*</span>}<input type="number" min="0" max="100000" step="1" required={form.priceType==='fixed'} disabled={form.priceType==='mrp'} value={form.price} onChange={e=>setField('price',e.target.value)} placeholder={form.priceType==='mrp'?'MRP selected':'e.g. 150'}/></label>
     <label>Dropdown type / flavour <small>(optional)</small><select value={form.variantLabel} onChange={e=>setField('variantLabel',e.target.value)}>{labels.map(l=><option key={l} value={l}>{l||'No dropdown'}</option>)}</select></label>
     {form.variantLabel==='Other'&&<label>Custom dropdown label<input value={otherVariant} onChange={e=>setOtherVariant(e.target.value)} placeholder="e.g. Spice level"/></label>}
     <label className="menu-form-wide">Options <small>(comma separated; shown as a customer dropdown)</small><input value={form.variantsText} onChange={e=>setField('variantsText',e.target.value)} placeholder="e.g. Regular, Masala, Paneer"/></label>
     <label className="menu-form-wide">Description <small>(optional)</small><textarea rows="3" maxLength="1000" value={form.description} onChange={e=>setField('description',e.target.value)} placeholder="Add ingredients, serving details or a short description…"/></label>
    </div>
    <div className="menu-image-editor">
     <div className="menu-image-preview">{form.image?<PhotoPreview item={{...form}}/>:<PhotoPreview item={{name:form.name,category:form.category}}/>}</div>
     <div className="menu-image-controls">
      <strong>Food image</strong>
      <p>Upload a dish photograph or paste a direct image / Pinterest pin link. The image is optimised automatically.</p>
      <label className="menu-file-button"><ImagePlus size={16}/>{imageBusy?'Preparing image…':'Upload image'}<input type="file" accept="image/png,image/jpeg,image/webp" disabled={imageBusy} onChange={e=>{handleImage(e.target.files?.[0]);e.target.value=''}}/></label>
      <label className="menu-image-url">Or image / Pinterest link<input value={form.image.startsWith('data:')||form.image.startsWith('sprite:')?'':form.image} onChange={e=>setField('image',e.target.value)} placeholder="https://in.pinterest.com/pin/… or https://…"/></label>
      <a className="menu-suggest-photo" href={pinterestSearchUrl({name:form.name||'Indian food'})} target="_blank" rel="noopener noreferrer">Find this dish on Pinterest ↗</a>
      <button type="button" className="menu-suggest-photo" onClick={useSuggestedImage}>Use suggested group photo</button>
      {form.image&&<button type="button" className="menu-suggest-photo" onClick={()=>setField('image','')}>Clear custom image</button>}
     </div>
     <label className="menu-active-toggle"><input type="checkbox" checked={form.active} onChange={e=>setField('active',e.target.checked)}/><span>{form.active?'Active & shown on /#/order':'Hidden from /#/order'}</span></label>
    </div>
    {error&&<p role="alert" className="inline-error">{error}</p>}
    <div className="menu-form-actions"><button className="button gold" disabled={saving||imageBusy}>{saving?'Saving…':editingId?'Save changes':'Add food item'}<Save size={16}/></button><button type="button" className="button outlined" onClick={resetForm} disabled={saving}>Reset</button></div>
   </form>}
  </section>
  <section className="menu-items-manager panel">
   <div className="menu-items-manager-heading">
    <div><p className="eyebrow">ONLINE ORDER MENU</p><h2>{statusFilter==='active'?'Active & shown items':statusFilter==='hidden'?'Hidden items':statusFilter==='mrp'?'Counter / MRP items':'All /#/order items'} <small className="menu-list-count">Showing {filtered.length} of {statusFilter==='mrp'?mrpItems.length:orderItems.length}</small></h2></div>
    <div className="menu-heading-actions">
     {statusFilter==='hidden'&&hiddenOrderItems.length>0&&(!confirmPurgeHidden?<button type="button" className="button outlined danger-outline" onClick={()=>setConfirmPurgeHidden(true)}><Trash2 size={14}/> Delete all hidden ({hiddenOrderItems.length})</button>:<span className="menu-inline-confirm"><span>Delete all {hiddenOrderItems.length} hidden?</span><button type="button" className="menu-confirm-yes" disabled={purgingHidden} onClick={purgeHiddenItems}>{purgingHidden?'Deleting…':'Yes, delete'}</button><button type="button" className="menu-confirm-no" onClick={()=>setConfirmPurgeHidden(false)}>Cancel</button></span>)}
     <button className="button outlined" onClick={()=>load()} disabled={loading}>{loading?'Loading…':'Refresh'}</button>
    </div>
   </div>
   {hiddenOrderItems.length>0&&statusFilter!=='hidden'&&<div className="menu-hidden-callout"><span><strong>{activeOrderItems.length}</strong> dishes are currently live on <strong>/#/order</strong>, plus <strong>{hiddenOrderItems.length}</strong> hidden {hiddenOrderItems.length===1?'item':'items'} (total {orderItems.length}).</span><button type="button" onClick={()=>setStatusFilter('hidden')}>View hidden ({hiddenOrderItems.length}) →</button></div>}
   <div className="menu-items-filters">
    <label className="menu-admin-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, group or flavour…"/></label>
    <select aria-label="Filter by group" value={groupFilter} onChange={e=>setGroupFilter(e.target.value)}><option value="All">All groups ({groups.length})</option>{groups.map(g=><option key={g} value={g}>{g}</option>)}</select>
    <select aria-label="Filter by status" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
     <option value="all">All /#/order items ({orderItems.length})</option>
     <option value="active">Active &amp; shown ({activeOrderItems.length})</option>
     <option value="hidden">Hidden items ({hiddenOrderItems.length})</option>
     {mrpItems.length>0&&<option value="mrp">Counter / MRP only ({mrpItems.length})</option>}
    </select>
   </div>
   {notice&&<p role="status" className="menu-manager-notice"><CheckCircle2 size={16}/>{notice}</p>}
   {error&&!formOpen&&<p role="alert" className="inline-error">{error}</p>}
   {loading?<p className="menu-manager-empty">Loading menu items…</p>:!filtered.length?<div className="menu-manager-empty"><Utensils size={25}/><strong>No matching food items</strong><span>{statusFilter==='hidden'&&hiddenOrderItems.length===0?'All /#/order items are currently active and visible.':'Try another search or filter.'}</span></div>:
    <div className="menu-table-wrap"><table className="menu-admin-table"><thead><tr><th>Image</th><th>Food item</th><th>Group</th><th>Type / flavour</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map(item=><tr key={item.id}>
     <td><PhotoPreview item={item} className="menu-table-photo"/></td>
     <td><strong>{item.name}</strong>{item.description&&<small>{item.description}</small>}</td>
     <td>{item.category}</td>
     <td>{item.variants?.length?<><strong>{item.variantLabel}</strong><small>{item.variants.join(', ')}</small></>:'—'}</td>
     <td>{typeof item.price==='number'?inr(item.price):item.price}</td>
     <td><span className={'menu-admin-status '+(item.active===false?'hidden':isOrderItem(item)?'live':'mrp')}>{item.active===false?'Hidden':isOrderItem(item)?'Active · Shown':'Counter MRP'}</span></td>
     <td>{confirmRemoveId===item.id?<div className="menu-inline-confirm"><button type="button" className="menu-confirm-yes" disabled={togglingId===item.id} onClick={()=>removePermanently(item)}>{togglingId===item.id?'…':'Delete'}</button><button type="button" className="menu-confirm-no" onClick={()=>setConfirmRemoveId('')}>No</button></div>:<div className="menu-admin-actions"><button type="button" title="Edit food item" aria-label={'Edit '+item.name} onClick={()=>startEdit(item)}><Pencil size={15}/></button><button type="button" disabled={togglingId===item.id} title={item.active===false?'Show on /#/order':'Hide from /#/order'} aria-label={(item.active===false?'Show ':'Hide ')+item.name} onClick={()=>toggleVisibility(item)}>{item.active===false?<Eye size={15}/>:<EyeOff size={15}/>}</button><button type="button" className="danger-icon" disabled={togglingId===item.id} title="Permanently delete food item" aria-label={'Delete '+item.name} onClick={()=>setConfirmRemoveId(item.id)}><Trash2 size={15}/></button></div>}</td>
    </tr>)}</tbody></table></div>}
   <p className="menu-admin-footnote">Showing the exact dishes listed on <strong>/#/order</strong> ({activeOrderItems.length} active &amp; shown, {hiddenOrderItems.length} hidden{mrpItems.length?`, plus ${mrpItems.length} counter-only MRP items under the status filter`:''}). Hide pauses a dish temporarily; Delete removes it permanently without affecting past order records.</p>
  </section>
 </section>
}

// Dish-specific Pinterest-grade & studio food photography for Aanch The Fire.
// Any custom image uploaded or linked by an admin in Menu Management always takes precedence.

const STUDIO_PHOTOS = {
  plainDosa: "/assets/aistudio/image_820b3f49.png",
  masalaDosa: "/images/dishes/masala-dosa.jpg",
  paneerTikka: "/images/dishes/paneer-tikka.jpg",
  shahiPaneer: "/images/dishes/shahi-paneer.jpg",
  dalMakhani: "/images/dishes/dal-makhani.jpg",
  hakkaNoodles: "/images/dishes/hakka-noodles.jpg",
  royalThali: "/images/dishes/royal-thali.jpg",
};

// Verified per-dish photographs (user-provided assets, Aanch studio photography,
// and direct high-resolution Pinterest i.pinimg.com links).
const dishPhotos = {
  "aanch special dosa": "https://i.pinimg.com/736x/7d/6c/b6/7d6cb638357e2ca525b096bab9f7007a.jpg",
  "aanch special paneer angara": "https://i.pinimg.com/736x/55/b2/e0/55b2e0f584c66aa64e18fd7ada8e291d.jpg",
  "aanch special paneer tikka": "https://i.pinimg.com/736x/34/4d/5e/344d5eda93328749661abef0a3b7f5e5.jpg",
  "aanch special pizza": "https://i.pinimg.com/736x/5d/e5/8c/5de58c10c42cc297bcb0dd86c363585f.jpg",
  "aanch special thali": "/images/dishes/royal-thali.jpg",
  "aloo jeera": "https://i.pinimg.com/736x/02/75/2c/02752ce0350292b1029d35b3fc9cb7bd.jpg",
  "aloo masala": "https://i.pinimg.com/736x/8e/18/a9/8e18a9f64eaf02e968e35101fa391467.jpg",
  "aloo paratha": "https://i.pinimg.com/736x/29/0d/5e/290d5e31220d550db5884975a9dceec6.jpg",
  "american nuts ice cream": "https://i.pinimg.com/originals/57/79/11/57791132af35b858a3834b9d089c46a4.jpg",
  "boondi raita": "https://i.pinimg.com/736x/95/0f/f2/950ff2667101ba9800f6662643fe9c0b.jpg",
  "bread butter": "https://i.pinimg.com/736x/fc/d6/e7/fcd6e76e3b0f4617c5c30730361a596b.jpg",
  "butter masala dosa": "https://i.pinimg.com/736x/6a/91/23/6a91231d3947697334a029f1e1ef7239.jpg",
  "butter naan": "https://i.pinimg.com/736x/87/6a/b5/876ab521ed5204be5a49b7e92455c742.jpg",
  "butter paneer dosa": "https://i.pinimg.com/736x/17/4c/be/174cbef391ac2e3bda630820b296a11e.jpg",
  "butterscotch ice cream": "https://img.freepik.com/premium-psd/delicious-caramel-ice-cream-scoop-with-sauce_1478080-687.jpg?semt=ais_hybrid&w=740&q=80",
  "butterscotch shake": "https://i.pinimg.com/736x/88/aa/59/88aa59b3a7624ec570e7b51ac68b738f.jpg",
  "chana masala": "https://i.pinimg.com/736x/58/08/11/58081187d0fbdd3866db8ca943f5f4af.jpg",
  "cheese burst pizza": "https://i.pinimg.com/originals/8d/22/0e/8d220e947978368054a1cc6802a90e1b.jpg",
  "cheese dosa": "https://i.pinimg.com/736x/d3/8a/5e/d38a5ec92123497deab1b8ade573f50a.jpg",
  "cheese naan": "https://i.pinimg.com/originals/fa/0a/ed/fa0aedb37b9214129910902731821ec7.jpg",
  "chhaach": "https://i.pinimg.com/736x/dc/34/d4/dc34d4c7740513d0142b0dbb48df9fed.jpg",
  "chhole bhature": "https://i.pinimg.com/736x/52/82/3e/52823e831f311a1e0b86ca897902675e.jpg",
  "chilli garlic noodles": "https://i.pinimg.com/736x/ab/69/a4/ab69a4da01b7e8d89e2bea79919ddb61.jpg",
  "chilli mushroom": "https://i.pinimg.com/originals/0e/a7/c8/0ea7c8bdeb4d0a950dcfb081e0f18c1f.jpg",
  "chilli paneer dry / gravy": "https://i.pinimg.com/736x/bd/d2/cf/bdd2cf973419568da097ed78072c43d2.jpg",
  "chilli potato": "https://i.pinimg.com/736x/72/e0/5b/72e05b124889a61fe09a734af356c8d2.jpg",
  "chinese bhel": "https://i.pinimg.com/736x/20/2e/fd/202efd885c6c4f36d59a54c7269865aa.jpg",
  "chinese sizzlers": "https://i.pinimg.com/736x/99/f1/ca/99f1ca2f24a45057a598f462283d1bf5.jpg",
  "choco chips ice cream": "https://i.pinimg.com/originals/13/12/46/1312464c17c18aaecbe38398b8f1e4e6.jpg",
  "chocolate ice cream": "https://as2.ftcdn.net/v2/jpg/09/61/40/89/1000_F_961408971_PDtTmnlGkH35Pb90iksBpqqHIIUMBleQ.jpg",
  "chocolate shake": "https://i.pinimg.com/736x/de/63/56/de63562d18f474eb0c2483082ef05696.jpg",
  "cold coffee": "https://i.pinimg.com/736x/59/a3/c9/59a3c915cb93c2796533a16a8043e393.jpg",
  "combo raita add-on": "https://i.pinimg.com/736x/27/2a/31/272a31cc00a5d04fff13664eba76b255.jpg",
  "crispy corn potato": "https://i.pinimg.com/originals/e4/77/6f/e4776f569795f60df68f83338ef70baa.webp",
  "crispy corn salt & pepper": "https://i.pinimg.com/736x/ea/df/a2/eadfa29c1f1929f1a6fe6e2ca122b03c.jpg",
  "crispy honey chilli potato": "https://i.pinimg.com/736x/5d/bd/9a/5dbd9a2f5a44fe6a6edd933e2ccd4ed4.jpg",
  "cucumber salad": "https://i.pinimg.com/736x/f0/d2/ac/f0d2ac70e8503a775b4486223e19c8b2.jpg",
  "dal maharani": "https://i.pinimg.com/originals/4e/4d/85/4e4d85ce092f88f7990695010c3fc660.jpg?nii=t",
  "dal makhani": "/images/dishes/dal-makhani.jpg",
  "dal tadka": "https://i.pinimg.com/736x/2a/8e/57/2a8e57bc82908377e58203bfd9f95e84.jpg",
  "deluxe thali": "https://i.pinimg.com/736x/a2/bb/d5/a2bbd55e26b31e5157b770d5e5292c0d.jpg",
  "dhokla": "https://i.pinimg.com/736x/76/2b/c7/762bc7aaf3b97d3eadbc27c309714fab.jpg",
  "dum aloo": "https://i.pinimg.com/736x/6a/09/9c/6a099cad9c59955576a4797d29edc127.jpg",
  "extra bhature": "https://i.pinimg.com/736x/ad/d4/cd/add4cdfba5add7913de7333f24e7c15d.jpg",
  "extra pav": "https://i.pinimg.com/originals/6d/98/35/6d9835d3c6b5384dd6bded75b88242a1.jpg",
  "farmer pizza": "https://i.pinimg.com/736x/9e/4d/3a/9e4d3a2d01f7b92f0109405f3bfaaa7b.jpg",
  "french fries": "https://i.pinimg.com/736x/2c/09/ee/2c09eeb03ddc24caad9349e105a32850--crispy-french-fries-french-fries-recipe.jpg",
  "fresh lime soda": "https://i.pinimg.com/736x/56/7a/e6/567ae6c9bf2c63731a91ff355fbd92f1.jpg",
  "fried papad": "https://i.pinimg.com/736x/c7/1c/10/c71c1033d5e50da30911f6acf75f3ac7.jpg",
  "fried rice": "https://i.pinimg.com/736x/1d/30/94/1d309419a87ac477f0ddbff317ae1063.jpg",
  "fruits raita": "https://i.pinimg.com/736x/30/80/b1/3080b1fde665116a3539b6f0ccb5628a.jpg",
  "garlic naan": "https://i.pinimg.com/736x/da/fa/f0/dafaf0f09e1a21e30e7395e176b12aef.jpg",
  "green salad": "https://i.pinimg.com/736x/2c/76/83/2c7683fbaecaffafe061f1e1e082849e.jpg",
  "green tea": "https://i.pinimg.com/736x/f8/cb/54/f8cb54505fa34d0db04cf33e4b9dcb6f.jpg",
  "grill sandwich": "https://i.pinimg.com/736x/14/6d/5f/146d5fea38ded5bcbfcb0ed1da9ec79d.jpg",
  "gulab jamun (2 pcs)": "https://i.pinimg.com/736x/ec/aa/a2/ecaaa23ff1c2cdd5c3640bca3de52820.jpg",
  "gulab jamun with ice cream": "https://i.pinimg.com/originals/dd/fe/1b/ddfe1bbf5e92c8ea7e9c679bef5444f6.jpg",
  "hakka noodles": "/images/dishes/hakka-noodles.jpg",
  "handi biryani": "https://i.pinimg.com/originals/01/d0/3c/01d03c27152c8176e41ce19db98eab78.jpg",
  "handi dal makhani": "https://i.pinimg.com/736x/eb/c4/1a/ebc41a43fa285135337a75db609d3eae.jpg",
  "handi dal tadka": "https://i.pinimg.com/736x/3a/d4/a8/3ad4a8a4fedae37ba6224a8984ddce56.jpg",
  "handi mix veg": "https://i.pinimg.com/736x/ea/75/b3/ea75b37a44b653915c3e22ec69e38462.jpg",
  "handi paneer": "https://img.freepik.com/premium-photo/traditional-clay-pot-fragrant-matar-paneer_762785-263357.jpg",
  "hot & sour soup": "https://i.pinimg.com/originals/fc/1e/58/fc1e58ef205ca347cdadb1c1e92bb07b.jpg",
  "hot coffee": "https://i.pinimg.com/736x/ff/b3/3d/ffb33d0d134a476d3d3836745c3a6061.jpg",
  "ice cream single scoop": "https://i.pinimg.com/736x/0f/e1/43/0fe143af82cd42600f2b94adc98c995e.jpg",
  "idli sambar": "https://i.pinimg.com/736x/ee/22/6d/ee226d0ec4f8d41b89eb320321ac1144.jpg",
  "jeera rice": "https://i.pinimg.com/736x/83/16/68/83166889a2820bcea00d12f35d0df484.jpg",
  "junglee combo — any one": "https://i.pinimg.com/originals/ff/64/51/ff64519be3c9617fe1be1381932a9952.jpg",
  "junglee sandwich": "https://i.pinimg.com/originals/9c/62/81/9c6281290fbfca0306d313278dec37a2.png",
  "kadai mushroom masala": "https://i.pinimg.com/736x/43/eb/36/43eb365e1829d983a054b5940f6bf482.jpg",
  "kadai paneer": "https://i.pinimg.com/originals/03/79/a0/0379a0ca50d38eea917739e0903d6348.jpg",
  "kaju curry": "https://i.pinimg.com/originals/c8/0f/15/c80f15e27763822c6057ccb15668acff.webp",
  "kashmiri dum aloo": "https://i.pinimg.com/736x/4d/90/2a/4d902ae2aa1ab4312f66ae3e73ec4b24.jpg",
  "kesar pista ice cream": "https://i.pinimg.com/736x/36/7b/b8/367bb8bcd4d2e2fb6338819a509076dd.jpg",
  "kesar pista shake": "https://i.pinimg.com/originals/48/fc/4d/48fc4dace7bdae0b63383e1344ffc89c.jpg",
  "khoya paneer": "https://i.pinimg.com/originals/8e/29/b4/8e29b48e03eeb2ce3b370752e95edcdb.jpg",
  "lachcha paratha": "https://i.pinimg.com/736x/28/06/23/280623bb516a5f58ac0e100a0bbef0f9.jpg",
  "lassi kesaria / masala": "https://i.pinimg.com/originals/c1/a9/fa/c1a9fab8150520b51ed7048f0377ac03.jpg",
  "lassi mango / sweet / salt": "https://i.pinimg.com/736x/e0/f2/b2/e0f2b2ee82d684be16e44bc2465215cc.jpg",
  "lemon iced tea": "https://i.pinimg.com/736x/fd/c8/fe/fdc8fe8fc3f8788a6a6b68f170e0bd38.jpg",
  "malai kofta": "https://i.pinimg.com/736x/d1/97/ee/d197eef12828d2e7b9cebd68e4ad0318.jpg",
  "manchow soup": "https://i.pinimg.com/736x/57/65/27/5765274fb9c57ec04db407546dbdfc1b.jpg",
  "mango ice cream": "https://i.pinimg.com/736x/32/ab/a6/32aba6ebcf319515b5bbb5cd2485b8ad.jpg",
  "margherita pizza": "https://i.pinimg.com/originals/9d/2f/62/9d2f62b46c1a23bd26df0d455c3a388f.webp",
  "masala dosa": "/images/dishes/masala-dosa.jpg",
  "masala papad": "https://i.pinimg.com/736x/04/c0/ca/04c0ca605c56780ee57ab6350d1ec93e.jpg",
  "masala tea": "https://i.pinimg.com/736x/72/48/d6/7248d6eae4b8a4873df147bcddf9aec5.jpg",
  "masala uttapam": "https://i.pinimg.com/originals/5b/3a/f9/5b3af9870f1f7017e1640545f543eff8.jpg",
  "matar methi malai": "https://pipingpotcurry.com/wp-content/uploads/2019/08/Methi-matar-malai-recipe-Piping-Pot-Curry-1.jpg",
  "matar mushroom": "https://i.pinimg.com/736x/53/42/dd/5342ddf0eb0ebca8a167e71bd78adacf.jpg",
  "matar paneer": "https://i.pinimg.com/736x/07/8d/a3/078da393d53b6b2173b4fb963f48867f.jpg",
  "mineral water": "https://img.freepik.com/premium-photo/glass-ice-water-with-lemon-slices-mint-leaves_558711-376.jpg",
  "missi masala roti": "https://i.pinimg.com/736x/76/25/12/762512fa5700a3ab96545f5eacaa93f3.jpg",
  "missi roti": "https://i.pinimg.com/736x/9a/86/fd/9a86fd365a580fe82c5a700c8c4517b1.jpg",
  "mix sauce pasta": "https://i.pinimg.com/736x/6d/c9/7c/6dc97cfdc943719c24db06ed0d7277c9.jpg",
  "mix uttapam": "https://i.pinimg.com/originals/49/9e/85/499e8560e92e43c24730e7847c142a1b.jpg",
  "mix veg": "https://i.pinimg.com/736x/65/90/54/659054c8051e294ed83e85797abc22f1.jpg",
  "mix veg raita": "https://cheftinaskitchen.com/wp-content/uploads/2026/04/0_0-1776635975291.jpeg",
  "mysore masala dosa": "https://i.pinimg.com/736x/e8/dc/7f/e8dc7f0b59b8602ba30621dee3c6291c.jpg",
  "mysore paneer masala dosa": "https://i.pinimg.com/736x/d6/cc/3a/d6cc3af9bded9ea25156f2010a427e06.jpg",
  "mysore plain dosa": "https://i.pinimg.com/736x/fd/2b/e7/fd2be7bb46b9eca348f92cc08375aed7.jpg",
  "navratan curry": "https://i.pinimg.com/736x/03/54/a0/0354a0d4a597f84b3513d06e5eddf107.jpg",
  "navratan pulao": "https://i.pinimg.com/736x/7b/f3/1b/7bf31be5f800afa2974a082d9a765456.jpg",
  "onion capsicum pizza": "https://i.pinimg.com/736x/5f/49/98/5f4998f0d645855a7bb7357e359b9646.jpg",
  "onion capsicum tomato pizza": "https://i.pinimg.com/736x/26/71/2f/26712fc2d35b2d24b8569ad233309b20.jpg",
  "onion pizza": "https://i.pinimg.com/736x/ee/f6/ed/eef6ed8086531f07247075b49c8ebecd.jpg",
  "onion uttapam": "https://i.pinimg.com/originals/5a/3a/54/5a3a547293ec37a8b434540141eab9c0.jpg",
  "oreo shake": "https://i.pinimg.com/736x/df/e5/69/dfe56950b7d11b81abcb6d301207ed9b.jpg",
  "paneer 65": "https://i.pinimg.com/originals/51/51/42/515142d50af27436223f4ea97a39f8d0.jpg",
  "paneer achari tikka": "https://i.pinimg.com/736x/d8/5d/f8/d85df8d237cf2072f299f3a2159b2bc2.jpg",
  "paneer bhurji": "https://i.pinimg.com/736x/d3/dd/06/d3dd064d632257372202a62cc0328328.jpg",
  "paneer butter masala": "https://i.pinimg.com/originals/7a/38/7e/7a387eb91df549a8b1e3c77b5ade2274.jpg",
  "paneer cheese dosa": "https://i.pinimg.com/736x/a2/85/43/a28543cedbd64083f8e12daf3759f092.jpg",
  "paneer do pyaza": "https://www.sharmispassions.com/wp-content/uploads/2026/02/paneer-curry01-720x720.jpg",
  "paneer dosa": "https://i.pinimg.com/originals/19/55/8a/19558a35247f27bdc9734e20549f2628.jpg",
  "paneer fried rice": "https://i.pinimg.com/736x/c5/40/b8/c540b807460ffd0e11cae23a1cc64a75.jpg",
  "paneer khada masala": "https://i.pinimg.com/736x/2c/23/a9/2c23a9a24b7b031f5ad01c900a9993d7.jpg",
  "paneer lababdar": "https://i.pinimg.com/originals/bc/68/52/bc6852c44be2e1904b2692bb1ce806fd.jpg",
  "paneer makhani": "https://i.pinimg.com/736x/3f/92/e5/3f92e545c4e43a120a6331a6aa302995.jpg",
  "paneer methi malai": "https://i.pinimg.com/736x/65/34/9d/65349d85bd4ae09447c5cf0b7ca92f9f.jpg",
  "paneer paratha": "https://i.pinimg.com/736x/e8/d0/37/e8d037d5bad51768b5c00b4375dd67e4.jpg",
  "paneer pasanda": "https://i.pinimg.com/736x/21/7b/88/217b889347ad66dec5b3d9718e7d2167.jpg",
  "paneer plain dosa": "https://i.pinimg.com/736x/99/40/72/9940727be218793f5de3450a6cc9cd14.jpg",
  "paneer pulao": "https://i.pinimg.com/originals/c0/58/e2/c058e21877c351230817d125c377dc9d.jpg",
  "paneer tikka": "/images/dishes/paneer-tikka.jpg",
  "paneer tikka pizza": "https://i.pinimg.com/736x/1e/33/61/1e336162c6172fdb30da0449f1bfd71d.jpg",
  "paneer tikka shashlik": "https://i.pinimg.com/originals/1e/ac/73/1eac730c5ee063caedbec4a5aaa1833f.png",
  "paneer veg uttapam": "https://i.pinimg.com/736x/24/5a/88/245a881aab6652aa707ac4469b2f5a3c.jpg",
  "pav bhaji": "https://i.pinimg.com/736x/8c/2e/9c/8c2e9c2460154e54b0813afed5752eae.jpg",
  "peanut masala": "https://i.pinimg.com/736x/ca/44/a9/ca44a9733aa18dfa83f5900890dccf81.jpg",
  "peri peri fries": "https://i.pinimg.com/736x/99/11/52/991152b1a71c0dfe362004600ca3deed.jpg",
  "pineapple ice cream": "https://i.pinimg.com/736x/4b/fe/4e/4bfe4ee52ea22708df76a6333181f84c.jpg",
  "pineapple raita": "https://i.pinimg.com/736x/72/56/6f/72566f7cc8a5c9e6564d89b95ab0d4df.jpg",
  "plain curd": "https://i.pinimg.com/736x/26/18/e5/2618e5ebd3ca9afcbc3f6f1f595e7d17.jpg",
  "plain dosa": "/assets/aistudio/image_820b3f49.png",
  "poha": "https://i.pinimg.com/736x/a8/e1/8c/a8e18cbd84eeb6c2f3bc4bdfa51860d7.jpg",
  "pyaz paratha": "https://static.wixstatic.com/media/491750_89f52dc965404620a2a10e9ea83fc26e~mv2.webp/v1/fill/w_800,h_800,al_c,q_85,enc_auto/491750_89f52dc965404620a2a10e9ea83fc26e~mv2.webp",
  "red pasta": "https://i.pinimg.com/736x/37/c2/e2/37c2e2a6b6534719bc700e17b3cc3714.jpg",
  "roasted papad": "https://i.pinimg.com/736x/c5/d1/5f/c5d15f661aad759d69ae3e7bbba492f9.jpg",
  "sada naan": "https://i.pinimg.com/736x/07/72/7d/07727da3bb64c97f7105429268de90df.jpg",
  "sambhar vada": "https://i.pinimg.com/736x/7c/25/06/7c25062db19fcdb416f9fdc2ee743da5.jpg",
  "sandwich veg": "https://i.pinimg.com/originals/f4/6c/77/f46c77b055af28261b6226fb6efc12c0.jpg",
  "sev bhaji": "https://i.pinimg.com/736x/57/12/e6/5712e605af19ba47734d9a7c62aaab82.jpg",
  "shahi paneer": "/images/dishes/shahi-paneer.jpg",
  "singapuri noodles": "https://i.pinimg.com/736x/24/25/c8/2425c81e6607eadb90e29a0ef4009bc4.jpg",
  "single sundae": "https://i.pinimg.com/736x/8f/1f/51/8f1f5199dfed8220908d02c1e1d81169.jpg",
  "soft drink": "https://img.freepik.com/premium-photo/refreshing-glass-cola-with-lemon-ice-isolated_1036975-24590.jpg?w=1380",
  "soya chaap gravy": "https://www.vegandietfood.com/wp-content/uploads/2026/05/Soya-Chaap-Masala-Recipe.jpg",
  "soya malai chaap": "https://i.pinimg.com/736x/c5/19/b4/c519b4e45a8e5e3108c7540d3e7e7dfd.jpg",
  "soya tandoori chaap": "https://i.pinimg.com/736x/b3/56/ae/b356aef400057870606be466c2f4cdf8.jpg",
  "spring roll": "https://i.pinimg.com/736x/da/1e/65/da1e650c4926324f9c7ce4a84bd38fb9.jpg",
  "sprouts": "https://i.pinimg.com/736x/58/ee/b7/58eeb7953b22dc4243e8484064fb0748.jpg",
  "steam rice": "https://i.pinimg.com/736x/3d/8c/07/3d8c07d9cd725fc7b7e6f14e8f90654a.jpg",
  "strawberry ice cream": "https://i.pinimg.com/736x/1a/1c/d5/1a1cd52ef5fc6e3b3f41e9dfcd458b10.jpg",
  "strawberry shake": "https://i.pinimg.com/736x/f3/88/91/f38891ec8c049f04c4e317ff28bd0771.jpg",
  "stuffed naan": "https://i.pinimg.com/736x/9f/ef/e2/9fefe2814349bf0633efb23978f40801.jpg",
  "sweet corn soup": "https://i.pinimg.com/736x/bb/c0/7a/bbc07a9ebb2bdc1706a0b17b68c0aeb2.jpg",
  "tandoori butter roti": "https://i.pinimg.com/736x/6b/18/c5/6b18c5ddc3fa4ca6aa78036aa216215d.jpg",
  "tandoori roti": "https://i.pinimg.com/originals/1e/ec/e8/1eece84d32b20bc8ef88fe78fd7a2603.jpg",
  "tawa butter roti": "https://i.pinimg.com/736x/00/ff/79/00ff79c11627274d94d631b7d10ec8b6.jpg",
  "tawa roti": "https://i.pinimg.com/736x/11/41/14/114114bbab6f7d368491e6904b4f1402.jpg",
  "tomato soup": "https://i.pinimg.com/736x/76/ea/0c/76ea0ca9b9ea415a915f5e2f14f10580.jpg",
  "tomato uttapam": "https://i.pinimg.com/originals/19/c0/20/19c0208ba8aac8f5d3edf892a6095877.jpg",
  "upma": "https://i.pinimg.com/736x/b4/39/5e/b4395ea162bbf0b1a5a182b7c92674a3.jpg",
  "uttapam": "https://i.pinimg.com/736x/9e/e4/40/9ee4401df0e1169912d807d81fb28e99.jpg",
  "vada sambhar": "https://i.pinimg.com/736x/da/cb/00/dacb00d3966a1c6931aeed9906721837.jpg",
  "vanilla ice cream": "https://i.pinimg.com/736x/f3/78/41/f37841505a440d2ccc6ce197c19c8bf1.jpg",
  "vanilla shake": "https://i.pinimg.com/originals/22/39/f7/2239f73cda0ee0f2f3c1ee6f4672a4ea.png",
  "veg cheese grill sandwich": "https://i.pinimg.com/736x/4d/92/b9/4d92b9db3723c56f2215bb38ef307ed6.jpg",
  "veg cheese sandwich": "https://i.pinimg.com/736x/b3/36/ad/b336ad47a8035f5122d2d281ef6be3f8.jpg",
  "veg grill sandwich": "https://i.pinimg.com/736x/9d/2e/ee/9d2eee40d2ee602f22967d3087d27ed6.jpg",
  "veg manchurian dry / gravy": "https://i.pinimg.com/736x/ed/b7/f4/edb7f4b9910508871f70db23c96fc684.jpg",
  "veg pulao": "https://i.pinimg.com/736x/28/8c/3b/288c3bccf56a2673c3d74d24df63bcc7.jpg",
  "veg sandwich": "https://i.pinimg.com/736x/6c/df/cd/6cdfcdc4e474b22e6319d0b7b8bf4d19.jpg",
  "vegetable noodles": "https://i.pinimg.com/736x/e1/44/96/e144967ced734bffc311f4b36c94ef99.jpg",
  "vegetable pizza": "https://i.pinimg.com/736x/d2/46/1b/d2461b47d40c70cb4f527d2d301ed23c.jpg",
  "vegetable sizzlers": "https://i.pinimg.com/originals/f9/7f/71/f97f7140907551e04be309793628195e.jpg",
  "white pasta": "https://i.pinimg.com/736x/f3/53/46/f3534651414f56ed7a43ead6b3623980.jpg",
};

// Editorial culinary collections for organizing the /#/order menu cleanly.
const photoGroups = [
  { id: "dosa", label: "Dosa Varieties", match: /\bdosa\b/, image: STUDIO_PHOTOS.plainDosa },
  { id: "uttapam", label: "Uttapam Varieties", match: /\buttapam\b/, image: dishPhotos["mix uttapam"] },
  { id: "idli-vada", label: "Idli & Vada", match: /\bidli\b|\bvada\b/, image: dishPhotos["idli sambar"] },
  { id: "dhokla", label: "Dhokla & Savouries", match: /\bdhokla\b/, image: dishPhotos["dhokla"] },
  { id: "poha-upma", label: "Poha, Upma & Breakfast Bowls", match: /\bpoha\b|\bupma\b|\bsprouts\b/, image: dishPhotos["poha"] },

  { id: "paneer-tikka", label: "Tandoori Starters & Chaap", match: /paneer tikka(?!.*pizza)|chaap(?!.*gravy)|shashlik/, image: STUDIO_PHOTOS.paneerTikka },
  { id: "sizzlers", label: "Sizzlers", match: /sizzler/, image: dishPhotos["vegetable sizzlers"] },

  { id: "paneer-curries", label: "Signature Paneer Curries", match: /shahi paneer|kadai paneer|matar paneer|khoya paneer|paneer bhurji|paneer butter masala|paneer do pyaza|paneer lababdar|paneer pasanda|paneer makhani|paneer methi malai|paneer khada masala|handi paneer|special paneer angara/, image: STUDIO_PHOTOS.shahiPaneer },
  { id: "dal-curries", label: "Slow-Simmered Dals", match: /\bdal\b/, image: STUDIO_PHOTOS.dalMakhani },
  { id: "vegetable-curries", label: "Seasonal Vegetable Curries", match: /kaju curry|malai kofta|chana masala|dum aloo|mix veg|matar|navratan curry|mushroom(?!.*chilli)|soya chaap gravy|sev bhaji|aloo jeera|aloo masala/, image: dishPhotos["malai kofta"] },

  { id: "noodles-rice", label: "Wok Noodles & Fried Rice", match: /noodle|fried rice/, image: STUDIO_PHOTOS.hakkaNoodles },
  { id: "indo-chinese", label: "Indo-Chinese Starters", match: /manchurian|chilli paneer|chilli potato|spring roll|chinese bhel|crispy corn|chilli mushroom/, image: dishPhotos["chilli paneer dry / gravy"] },

  { id: "pizza", label: "Stone-Baked Pizzas", match: /\bpizza\b/, image: dishPhotos["margherita pizza"] },
  { id: "pasta", label: "Artisan Pastas", match: /\bpasta\b/, image: dishPhotos["red pasta"] },
  { id: "fries", label: "Fries & Crispy Bites", match: /\bfries\b|paneer 65|peanut masala/, image: dishPhotos["peri peri fries"] },

  { id: "soups", label: "Comforting Soups", match: /\bsoup\b/, image: dishPhotos["manchow soup"] },
  { id: "sandwiches", label: "Grilled & Club Sandwiches", match: /sandwich|bread butter/, image: dishPhotos["veg cheese grill sandwich"] },

  { id: "breads", label: "Tandoori Rotis, Naans & Parathas", match: /\broti\b|\bnaan\b|\bparatha\b/, image: dishPhotos["garlic naan"] },
  { id: "rice-biryani", label: "Handi Biryani, Pulao & Rice", match: /biryani|pulao|\brice\b/, image: dishPhotos["handi biryani"] },
  { id: "thalis-meals", label: "Royal Thalis & Street Classics", match: /thali|combo(?!.*raita)|pav bhaji|chhole bhature|extra pav|extra bhature/, image: STUDIO_PHOTOS.royalThali },

  { id: "tea-coffee", label: "Artisanal Chai & Coffee", match: /\btea\b(?!.*iced)|\bchai\b|\bcoffee\b/, image: dishPhotos["masala tea"] },
  { id: "lassi-coolers", label: "Lassi, Chhaach & Coolers", match: /lassi|chhaach|lime soda|iced tea|soft drink|mineral water/, image: dishPhotos["lassi mango / sweet / salt"] },
  { id: "shakes", label: "Thick Shakes", match: /shake/, image: dishPhotos["oreo shake"] },

  { id: "gulab-jamun", label: "Warm Indian Desserts", match: /gulab jamun/, image: dishPhotos["gulab jamun (2 pcs)"] },
  { id: "ice-cream", label: "Ice Creams & Sundaes", match: /ice cream|sundae/, image: dishPhotos["single sundae"] },
  { id: "raita-sides", label: "Raita, Curd, Papad & Salads", match: /raita|curd|papad|salad/, image: dishPhotos["boondi raita"] },
];

// Detects previously seeded default images so existing database rows automatically
// upgrade to the new dish-specific Pinterest & studio photos without overwriting admin uploads.
const LEGACY_STATIC_DEFAULTS = new Set([
  "/images/paneer.webp",
  "/images/snacks.webp",
  "/images/feast.webp",
]);

const LEGACY_TINY_BASE64_PREFIXES = [
  "data:image/webp;base64,UklGRgoJAABXRUJQVlA4IP4I",
  "data:image/webp;base64,UklGRgANAABXRUJQVlA4IPQM",
  "data:image/webp;base64,UklGRpIKAABXRUJQVlA4IIYK",
  "data:image/webp;base64,UklGRiAOAABXRUJQVlA4IBQO",
];

export function isLegacyDefaultFoodPhoto(value) {
  if (typeof value !== "string") return true;
  const trimmed = value.trim();
  if (!trimmed || /^sprite:/i.test(trimmed)) return true;
  if (LEGACY_STATIC_DEFAULTS.has(trimmed)) return true;
  if (LEGACY_TINY_BASE64_PREFIXES.some((prefix) => trimmed.startsWith(prefix))) return true;
  if (/^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/.+\?width=(?:720|800)$/i.test(trimmed)) {
    return true;
  }
  return false;
}

function normalizeDishName(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function foodPhotoGroup(item) {
  const name = normalizeDishName(item?.name);
  const category = String(item?.category || "").toLowerCase();
  const matched = photoGroups.find((group) => group.match.test(name));
  if (matched) return { id: matched.id, label: matched.label, image: matched.image };
  if (/beverages|shakes/.test(category)) return { id: "lassi-coolers", label: "Lassi, Chhaach & Coolers", image: dishPhotos["lassi mango / sweet / salt"] };
  if (/chinese/.test(category)) return { id: "indo-chinese", label: "Indo-Chinese Starters", image: STUDIO_PHOTOS.hakkaNoodles };
  if (/tandoori/.test(category)) return { id: "paneer-tikka", label: "Tandoori Starters & Chaap", image: STUDIO_PHOTOS.paneerTikka };
  if (/north indian|handi/.test(category)) return { id: "paneer-curries", label: "Signature Paneer Curries", image: STUDIO_PHOTOS.shahiPaneer };
  if (/south indian|breakfast/.test(category)) return { id: "dosa", label: "Dosa Varieties", image: STUDIO_PHOTOS.plainDosa };
  if (/breads|rice/.test(category)) return { id: "breads", label: "Tandoori Rotis, Naans & Parathas", image: dishPhotos["butter naan"] };
  if (/thali|meals/.test(category)) return { id: "thalis-meals", label: "Royal Thalis & Street Classics", image: STUDIO_PHOTOS.royalThali };
  const slug = category.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "aanch-favourites";
  return { id: "menu-group-" + slug, label: item?.category || "Aanch Favourites", image: STUDIO_PHOTOS.royalThali };
}

export function defaultFoodPhoto(item) {
  const normalized = normalizeDishName(item?.name);
  if (normalized && dishPhotos[normalized]) return dishPhotos[normalized];
  return foodPhotoGroup(item).image;
}

export function foodPhoto(item) {
  const savedImage = typeof item?.image === "string" ? item.image.trim() : "";
  const isBrowserImage = /^(?:https?:\/\/|\/(?:images|assets)\/|data:image\/(?:webp|jpeg|png);base64,)/i.test(savedImage);
  if (savedImage && isBrowserImage && !isLegacyDefaultFoodPhoto(savedImage)) {
    return savedImage;
  }
  return defaultFoodPhoto(item);
}

export function foodPhotoFallback(item) {
  const name = normalizeDishName(item?.name);
  const category = String(item?.category || "").toLowerCase();
  if (/plain dosa/.test(name)) return STUDIO_PHOTOS.plainDosa;
  if (/dosa|idli|vada|uttapam|upma|poha|dhokla/.test(name) || /south indian|breakfast/.test(category)) {
    return STUDIO_PHOTOS.masalaDosa;
  }
  if (/tikka|chaap|sizzler|shashlik/.test(name) || /tandoori/.test(category)) {
    return STUDIO_PHOTOS.paneerTikka;
  }
  if (/\bdal\b/.test(name)) {
    return STUDIO_PHOTOS.dalMakhani;
  }
  if (/noodle|manchurian|chilli|fried rice|spring roll|chinese|pasta|pizza|fries|soup|sandwich/.test(name) || /chinese|continental|sandwich|soup/.test(category)) {
    return STUDIO_PHOTOS.hakkaNoodles;
  }
  if (/paneer|curry|kofta|chana|aloo|veg|mushroom|sev/.test(name) || /north indian|handi/.test(category)) {
    return STUDIO_PHOTOS.shahiPaneer;
  }
  return STUDIO_PHOTOS.royalThali;
}

export function foodPhotoStyle(item) {
  return {
    backgroundImage: "url(\"" + String(foodPhoto(item)).replace(/"/g, "%22") + "\")",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
}

export function pinterestSearchUrl(item) {
  const dishName = String(item?.name || "Indian food").trim() || "Indian food";
  return "https://in.pinterest.com/search/pins/?q=" + encodeURIComponent(dishName) + "&rs=typed";
}

var FullNameinput = document.getElementById("FullNameinput");
var PhoneNumberInput = document.getElementById("PhoneNumberInput");
var EmaileAddressINput = document.getElementById("EmaileAddressINput");
var AddressINput = document.getElementById("AddressINput");
var GruopInput = document.getElementById("GruopInput");
var NotesINput = document.getElementById("NotesINput");
var SearchInput = document.getElementById("SearchInput");

function show() {
  document.getElementById("cards").classList.remove("d-none");
  document.getElementById("row-data").classList.remove("d-none");
}
function cansel() {
  document.getElementById("cards").classList.add("d-none");
  document.getElementById("row-data").classList.add("d-none");
}

var productlist = [];
function AddProduct() {
  var NewItem = {
    FullName: FullNameinput.value,
    phone: PhoneNumberInput.value,
    email: EmaileAddressINput.value,
    address: AddressINput.value,
    group: GruopInput.value,
    note: NotesINput.value,
  };
  // document.getElementById("card").classList.remove("d-non")
  // console.log(FullName.value)
  // ShowProduct();
  productlist.push(NewItem);
  ShowProduct();
  ClearINput();

  // console.log(productlist)
}

function ShowProduct() {
  var box = "";
  for (var i = 0; i < productlist.length; i++) {
    // const element = array[i];

    box += `
<div class="col-md-6 p-2"> <!-- العمود الخارجي وبنديله padding بسيط عشان المسافات -->
    <div class="boxs  p-3 text-balck rounded shadow-lg "> <!-- الكارت الفعلي اللي واخد التنسيق واللون -->
        <div class="I-N-N">
            <div class="avater-2"><img class="w-100" src="./avatar-2.jpg" alt=""></div>
            <div class="name-phone">
                <p>${productlist[i].FullName}</p>
                <div class="Phone">
                    <i class="fa-solid fa-phone"></i>
                    <p>${productlist[i].phone}</p>
                </div>
            </div>
        </div>
        
        <div class="Emaill">
            <i class="fa-solid fa-envelope"></i>
            <p>${productlist[i].email}</p>
        </div>
        <div class="address">
            <i class="fa-solid fa-location-dot"></i>
            <p>${productlist[i].address}</p>
        </div>
        <div>
            <p>${productlist[i].group}</p>
        </div>
        
        <div class="end-buttons">
            <div>
                <button><i class="fa-solid fa-phone"></i></button>
                <button><i class="fa-solid fa-envelope"></i></button>
            </div>
            <div>
                <button onclick="showFavorites(${i})"> <i class="fa-regular fa-star"></i></button>
                <button onclick="showEmargancy(${i})"><i class="fa-solid fa-heart"></i></button>
                <button onclick ="retraiveData(${i})"><i class="fa-solid fa-pen"></i></button>
                <button onclick="DeletProduct(${i})"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    </div>
</div>
`;
  }
  document.getElementById("products").innerHTML = box;
}

function ClearINput() {
  FullNameinput.value = "";
  PhoneNumberInput.value = "";
  EmaileAddressINput.value = "";
  AddressINput.value = "";
  GruopInput.value = "";
  NotesINput.value = "";
}

function DeletProduct(index) {
  productlist.splice(index, 1); //هتاخد رثم الايندس عن طريق براميتر  والواحد دا الي هوا عدد العناصر الي عايز احزفه
  ShowProduct();
}
var NUM = -1;
function retraiveData(index) {
  //دي المفروض ترجعليالداتا في الانبوت عشان لو احتجت اعدل حاجه
  NUM = index;
  var product = productlist[NUM];
  FullNameinput.value = product.FullName;
  PhoneNumberInput.value = product.phone;
  EmaileAddressINput.value = product.email;
  AddressINput.value = product.address;
  GruopInput.value = product.group;
  NotesINput.value = product.note;
  document.getElementById("cards").classList.remove("d-none");
  document.getElementById("row-data").classList.remove("d-none");
}

function update() {
  var NewItem = {
    FullName: FullNameinput.value,
    phone: PhoneNumberInput.value,
    email: EmaileAddressINput.value,
    address: AddressINput.value,
    group: GruopInput.value,
    note: NotesINput.value,
  };

  productlist.splice(NUM, 1, NewItem);
  ShowProduct();
  ClearINput();
  NUM = -1;
}
function save() {
  if (NUM === -1) {
    AddProduct();
  } else {
    update();
  }
}
// function Favorites(index) {
//   if (productlist[index].isFavorite === undefined) {
//     productlist[index].isFavorite = false;
//   }

//   productlist[index].isFavorite = !productlist[index].isFavorite;

//   var totalFavorites = 0;
//   for (var i = 0; i < productlist.length; i++) {
//     if (productlist[i].isFavorite === true) {
//       totalFavorites++;
//     }
//   }

//   document.getElementById("fov").innerHTML = totalFavorites;
//   total();


 
// }
// function emargancy(index){
//     if(productlist[index].isemargancy === undefined){
//             productlist[index].isemargancy = false;
//     }

//      productlist[index].isemargancy = !productlist[index].isemargancy;

//      var totalemargancy = 0;
//      for (var i = 0; i < productlist.length; i++) {
//         if(productlist[i].isemargancy===true){
//             totalemargancy++;
//         }
//      }
//      document.getElementById("emargancy").innerHTML=totalemargancy;
//      total();

//     }

function total(){
    var grandTotal =0
    for (var i = 0; i < productlist.length; i++) {
        if(productlist[i].isFavorite===true){
            grandTotal++;
        }
        if(productlist[i].isemargancy===true){
            grandTotal++;
        }
        
    }
    document.getElementById("Total").innerHTML=grandTotal;
}
function showEmargancy(index) {
  // 1. تشيك الأمان وقلب الحالة (باستخدام نفس الاسم اللي في الـ total وهو isemargancy)
  if (productlist[index].isemargancy === undefined) {
    productlist[index].isemargancy = false;
  }
  productlist[index].isemargancy = !productlist[index].isemargancy;

  // 2. تجهيز الـ box والعداد الجديد
  var box = "";
  var totalEmergency = 0; // العداد اللي كان ناقصك!

  for (var i = 0; i < productlist.length; i++) {
    // لو العنصر مفعّل في الطوارئ
    if (productlist[i].isemargancy === true) {
      totalEmergency++; // زود العداد 1

      // ضيف الكارت بتاعه في الـ box
      box += `
            <div class="bg-info declaer-ema">
                <div class="icon-emargancy">
                    <i class="fa-regular fa-user"></i>
                </div>
                <div>
                    <h5 class="mb-0">${productlist[i].FullName}</h5>
                    <p>${productlist[i].phone}</p>
                </div>
                <div class="icon-phone">
                    <i class="fa-solid fa-phone"></i>
                </div>
            </div>
            `;
    }
  }

  // 3. تحديث الرقم في مربع الـ Emargancy اللي فوق
  document.getElementById("emargancy").innerHTML = totalEmergency;

  // 4. عرض الكروت بالتفصيل في الـ showEma تحت
  document.getElementById("showEma").innerHTML = box;

  // 5. تحديث التوتال العام الكلي فوق
  total();
}


function showFavorites(index){
  if(productlist[index].isFavorite === undefined){
    productlist[index].isFavorite = false;
  }
  productlist[index].isFavorite = !productlist[index].isFavorite;

  var box = "";
  var totalFavorites= 0;

  for (var i = 0; i < productlist.length; i++) {
    if (productlist[index].isFavorite === true) {
      totalFavorites++;
      box = `
    <div class="bg-info declaer-ema">
                <div class="icon-emargancy">
                    <i class="fa-regular fa-user"></i>
                </div>
                <div>
                    <h5 class="mb-0">${productlist[i].FullName}</h5>
                    <p>${productlist[i].phone}</p>
                </div>
                <div class="icon-phone">
                    <i class="fa-solid fa-phone"></i>
                </div>
            </div>
            `;
    }
  }
  document.getElementById("fov").innerHTML = totalFavorites;
  document.getElementById("show-fov").innerHTML = box;
    total();

}

function Search(){
  var userTextSearch = SearchInput.value;
 var box = "";
 for (var i = 0; i < productlist.length; i++) {
   // const element = array[i];
   if(productlist[i].FullName.includes(userTextSearch)){

   box += `
<div class="col-md-6 p-2"> <!-- العمود الخارجي وبنديله padding بسيط عشان المسافات -->
    <div class="boxs  p-3 text-balck rounded shadow-lg "> <!-- الكارت الفعلي اللي واخد التنسيق واللون -->
        <div class="I-N-N">
            <div class="avater-2"><img class="w-100" src="./avatar-2.jpg" alt=""></div>
            <div class="name-phone">
                <p>${productlist[i].FullName}</p>
                <div class="Phone">
                    <i class="fa-solid fa-phone"></i>
                    <p>${productlist[i].phone}</p>
                </div>
            </div>
        </div>
        
        <div class="Emaill">
            <i class="fa-solid fa-envelope"></i>
            <p>${productlist[i].email}</p>
        </div>
        <div class="address">
            <i class="fa-solid fa-location-dot"></i>
            <p>${productlist[i].address}</p>
        </div>
        <div>
            <p>${productlist[i].group}</p>
        </div>
        
        <div class="end-buttons">
            <div>
                <button><i class="fa-solid fa-phone"></i></button>
                <button><i class="fa-solid fa-envelope"></i></button>
            </div>
            <div>
                <button onclick="showFavorites(${i})"> <i class="fa-regular fa-star"></i></button>
                <button onclick="showEmargancy(${i})"><i class="fa-solid fa-heart"></i></button>
                <button onclick ="retraiveData(${i})"><i class="fa-solid fa-pen"></i></button>
                <button onclick="DeletProduct(${i})"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    </div>
</div>
`;
  }
 }

 document.getElementById("products").innerHTML = box;

}



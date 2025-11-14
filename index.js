// 1 - masala

// let boolean = false;

// const promise1 = new Promise((resolve) => {
//   setTimeout(() => {
//     if (!boolean) {
//       boolean = true;
//       resolve("birinci promise tugadi");
//     }
//   }, 3000);
// });
// const promise2 = new Promise((resolve) => {
//   setTimeout(() => {
//     if (!boolean) {
//       boolean = true;
//       resolve("ikkinchi promise ishladi");
//     }
//   }, 2000);
// });
// const promise3 = new Promise((resolve) => {
//   setTimeout(() => {
//     if (!boolean) {
//       boolean = true;
//       resolve("uchinchi promise ishladi");
//     }
//   }, 5000);
// });
// promise1.then((x) => console.log(x));
// promise2.then((x) => console.log(x));
// promise3.then((x) => console.log(x));

// zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz

// const promise1 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("birinchi promise");
//   }, 4000);
// });
// const promise2 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("ikkinchi promise");
//   }, 3000);
// });
// const promise3 = new Promise((resolve) => {
//   setTimeout(() => {
//     resolve("uchinchi promise");
//   }, 500);
// });

// Promise.race([promise1, promise2, promise3]).then((result) => {
//   console.log(result);
// });

// 2 - masala

// class Animal {
//   constructor(name) {
//     if (!name) throw new Error("nom kiritilmagan");
//     this.nom = name;
//   }
// }
// class Tiger extends Animal {
//   constructor(name, voice) {
//     super(name);
//     if (!voice) throw new Error("ovoz kiritilmagan");
//     this.ovoz = voice;
//   }
//   voice() {
//     return `${this.nom} ning ovozi ${this.ovoz}`;
//   }
// }
// const tiger = new Tiger("tiger", "roar");
// console.log(tiger.voice());

// class Dolphin extends Animal {
//   constructor(name, hourse) {
//     super(name);
//     if (!hourse) throw new Error("soat kiritilmagan");
//     this.soat = hourse;
//   }
//   speed() {
//     return `${this.nom}ning tezligi ${this.soat} soatda ${this.soat * 55}km`;
//   }
// }
// const dolphin = new Dolphin("dolphin", 2);
// console.log(dolphin.speed());

// class TyrannosaurusRex extends Animal {
//   constructor(name, weight) {
//     super(name);
//     if (!weight) throw new Error("vazni kiritilmagan");
//     this.vazni = weight;
//   }
//   weight_difference() {
//     return `${this.nom}ning vazni o'rta odamning vaznidan ${
//       this.vazni - 80
//     }kg o'gir bo'lgan`;
//   }
// }
// const Tirex = new TyrannosaurusRex("TyrannosaurusRex", 8000);
// console.log(Tirex.weight_difference());

// 3 - masala

// class MYCLASS {
//   static sort_and_toUppercase(str) {
//     if (typeof str != "string") throw new Error("string kiriting");
//     let result = str.replace(/\d/g, "").toUpperCase();
//     return result;
//   }
//   static arr_sort(arr) {
//     let str = "";
//     let sum = 0;
//     for (const el of arr) {
//       typeof el == "string" ? (str += " " + el) : (sum += el);
//     }
//     return `kiritilgan arraydagi so'zlar: ${str.trim()} va raqamlar yig'gindisi: ${sum}`;
//   }
//   static when_is_the_salary() {
//     return `maoshni ${Math.floor(Math.random() * 30)} kundan keyin olasan`;
//   }
// }
// console.log(MYCLASS.sort_and_toUppercase("javasc55rip3t h3e3ll0o w0rld"));
// console.log(MYCLASS.arr_sort([22, 100, "hello", 0, "world"]));
// console.log(MYCLASS.when_is_the_salary());

// 4 - masala

// class MainPassWord {
//   #password;
//   constructor(password) {
//     this.#password = password;
//   }
//   get main_pass() {
//     return this.#password;
//   }
//   set main_pass(new_pass) {
//     return (this.#password = new_pass);
//   }
// }
// let pass = new MainPassWord("1234");
// console.log(pass.password);
// console.log(pass.main_pass);
// pass.main_pass = "5678";
// console.log(pass.password);
// console.log(pass.main_pass);



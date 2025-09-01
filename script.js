// function hello(){
// console.log("hello");
// }
// setTimeout(()=>{
//   console.log("hello");
// },4000);
// function sum(a,b){
//  console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//   sumCallback(a,b);
// }
// calculator(1,2,sum);

// function getData(dataId,getNextdata){
//   return new Promise((resolve,reject)=>{
// setTimeout(()=>{
//  console.log("data",dataId);
//  resolve("success");
//  if(getNextdata)
//  getNextdata();
//  },2000);
//   })
// }

//async await
// (async function (){
//   await getData(1);
//   await getData(2);
//   await getData(3);
//   await getData(4);
//   await getData(5);
//   await getData(6);
//   await getData(7);

// })();
//fetch api
const URL= "https://official-joke-api.appspot.com/jokes/random";
const newJoke=document.getElementById("joke");
const newBtn=document.getElementById("button");
const randomJoke= async ()=>{
await fetch(URL).then((res)=>{
 return res.json();
}).then((data)=>{
  console.log(data);
newJoke.innerHTML=`${data.setup} <br> ${data.punchline}`;
});
};
newBtn.addEventListener("click",randomJoke);











//promise chain
// getData(1).then((res)=>{
//   return getData(2);
// }).then((res)=>{
//    return getData(3);
// }).then((res)=>{
//   return getData(4);
// })


//callback hell
// getData(1,()=>{
// getData(2,()=>{
//   getData(3,()=>{
//     getData(4,()=>{
//       getData(5)
//     })
//   })
// })
// })
// const newPromise= ()=>{
// return new Promise((resolve,reject)=>{
//   console.log("I am promise");
//   reject("errors");
// })
// }
// let promise=newPromise();
// promise.then((res)=>{
//   console.log("promise resolve");
// })
// promise.catch((err)=>{
//   console.log("promise rejected",err);
// })

//promise chain
// const asyncFunc1=()=>{
//  return new Promise((resolve,reject)=>{
//   setTimeout(()=>{
//  console.log("data1")
//   resolve("success");
//   },4000);
 
//  })
// }

// const asyncFunc2=()=>{
//  return new Promise((resolve,reject)=>{
//   setTimeout(()=>{
// console.log("data2")
//   resolve("success");
//   },4000)
  
//  })
// }
// const asyncFunc3=()=>{
//  return new Promise((resolve,reject)=>{
//   setTimeout(()=>{
// console.log("data3")
//   resolve("success");
//   },4000)
  
//  })
// }
// asyncFunc1().then((res)=>{
//   console.log(res);
// asyncFunc2().then((res)=>{
//   console.log(res);
//   asyncFunc3().then((res)=>{
//   console.log(res);
// })
// })
// })

// async function hello(){
//   console.log("hello");
// }
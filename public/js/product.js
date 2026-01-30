console.log("✅ product.js loaded");

window.onSubmitHandler = function (event) {
  event.preventDefault();
  console.log("✅ Form submitted!");

  const product= event.target.product.value;
  
  const obj={
	 "productName": product
  }

  axios.post("http://localhost:3000/api/product", obj).then((response)=>{
	console.log(response.data);
  })

};

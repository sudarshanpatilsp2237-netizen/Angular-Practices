import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Product } from '../../shared/product.model';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit{
  myReactiveForm : any;
  products:any[]= [];
  bagProducts:any[]=[];
  imageError='';
  ngOnInit(): void {
    this.myReactiveForm = new FormGroup({
      productName:new FormControl("",Validators.required),
      price:new FormControl("",Validators.required),
      image:new FormControl("",Validators.required)

    })
}

onChangeFile(eve:any){
  const file = eve.target.files[0];
    console.log(file);
    
    if (file) {

      if (file.size > 100000) {
        this.imageError = 'Image size must be less than 100KB';
        return;
      }

      this.imageError = '';

      const reader = new FileReader();

      reader.onload = () => {
        this.myReactiveForm.patchValue({
          image: reader.result
        });
      };

      reader.readAsDataURL(file);
    }
}
increaseCount(prod:any){
  prod.quantity++;
  prod.total = prod.quantity * prod.price;
  
}

decreaseCount(prod:any){
  prod.quantity--;
  prod.total = prod.quantity * prod.price;
  //console.log("Look here",eve);
  
}

onReactiveSubmit(){
  const myProducts : Product = {
    name:this.myReactiveForm.value.productName,
    price:this.myReactiveForm.value.price,
    image:this.myReactiveForm.value.image,
    quantity:1,
    total:this.myReactiveForm.value.price,
  }
  this.products.push(myProducts);
  this.myReactiveForm.reset();
  
}

fillBag(prod:any){
  this.bagProducts.push(prod);
}
EraseData(i:any){
  this.bagProducts.splice(i,1);
}

}

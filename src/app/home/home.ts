import { Component, input, signal } from '@angular/core';
import { HomeService } from '../home.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  title_ho = 'This is your place to learn'
serverid:number = 10
serverstatus: string = 'offline'
getServerStatus(){
  return this.serverstatus
}
allowNewserver:boolean = false

// constructor(){
//   setTimeout(()=>{
//     this.allowNewserver=true;},2000);
// }
myfurniture = "List of my furniture below";
furnitures!:string[];



constructor(service:HomeService){
// this is called adding dependency as a parameter
//  to decouple the component from the service and it wont 
// give problems when changes are made to the service or component etc HENCE
// DEPENDENCY INJECTIONS -- means providing dependencies of a class to its constructor
//THE SERVICES MUST BE SAVED SOME WHERE IN THE MODULE UNDER PROVIDERS
//SO HAVING SAVED IN THE MODULE, and Instantiate the service as a parameter in the consutructor and inject the services thats DI
this.furnitures = service.getFurniture()
}
}

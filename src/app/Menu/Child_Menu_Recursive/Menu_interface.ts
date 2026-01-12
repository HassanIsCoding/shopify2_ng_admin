export interface vm_NavItem {
    displayName: string;
    iconName: string;
    route?: string;
    children?: vm_NavItem[];
  }


export interface API_Return<T>{

  result: any
  value : mydata<T>

}

export interface mydata<T>{
  isSuccess: boolean ;
  msg:string;
  data: T;

}
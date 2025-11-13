import { toast } from "react-toastify";

const getStoredBook = () => {
    const storedBookSTR = localStorage.getItem('readList');
    if(storedBookSTR){
        const storedBookData = JSON.parse(storedBookSTR);
        return storedBookData;
    }
    else{
        return [];
    }
}
const addToStoredDB = (id) => {
    const storedBookData = getStoredBook();
    
    if(storedBookData.includes(id)){
        console.log("hello");
        //alert("bhai ei id already exist!");
        toast("Already Exist.....")
    }
    else{
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem("readList", data);
        toast("Added To ReadList")
    }
}

const getWishListBook = () => {
    const storedBookSTR = localStorage.getItem("wishList");
    if(storedBookSTR){
        const storedBookData = JSON.parse(storedBookSTR);
        return storedBookData;
    }
    else return [];
}
const addToWishList = (id) => {
    const storedBookData = getWishListBook();
    if(storedBookData.includes(id)){
        console.log("Already Exist");
        toast("Already Exist!");
    }
    else{
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem("wishList", data);
       toast("Added To WishList");
    }
}
export {addToStoredDB, getStoredBook, getWishListBook, addToWishList};
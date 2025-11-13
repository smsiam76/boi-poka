import { Link, useLoaderData, useParams } from "react-router";
import { addToStoredDB, addToWishList } from "../../utility/addToDB";
import { ToastContainer } from "react-toastify";

const BookDetails = () => {
    const data = useLoaderData();
    const {id} = useParams();
    const bookId = parseInt(id);
    //console.log(id, bookId, data);
    const singleBook = data.find(book => book.bookId === bookId);
    console.log(singleBook);
    const { bookName, author, image, review, tags, category, rating,  yearOfPublishing, totalPages, publisher }= singleBook;
    
    const handleMarkAsRead = (id) => {
        console.log("Succesfully added");
      
        addToStoredDB(id);
    }
    const handleWishList = (id) => {
        console.log("Added");
        
        addToWishList(id);
        
    }
    return (
        <section className="mb-16">
           <div className="max-w-7xl mx-auto">
                <div className="md:flex gap-12">
                    <figure className="flex-1 bg-gray-100">
                        <img className="w-10/12 mx-auto py-16 px-8" src={image} alt={bookName}  />    
                    </figure>
                    <div className="flex-1">
                        <div>
                            <h3 className="text-4xl font-bold mb-4">{bookName}</h3>
                            <p className="text-xl font-medium">By: {author}</p>
                            <span className="divider"></span>
                            <p className="text-xl font-medium">{category}</p>
                            <span className="divider"></span>
                        </div>
                        <div>
                            <p className="mb-8"><span className="font-bold">Review:</span> {review}</p>
                            <p className="flex items-center">
                                <span className="font-bold mr-4">Tag: </span>
                                {
                                tags.map((tag, index) => <span  
                                    key={index}
                                    className="font-medium text-green-600 bg-green-100 mr-4 px-4 py-2 rounded-4xl"
                                    >#{tag}</span>)
                                }
                                </p>
                                <span className="divider"></span>
                        </div>
                        <div className="space-y-4">
                            <p>
                                <span className="font-medium mr-2">Number of Pages:</span> {totalPages}
                            </p>
                            <p>
                                <span className="font-medium mr-2">Publisher:</span> {publisher}
                            </p>
                            <p>
                                <span className="font-medium mr-2">Year of Publishing:</span> {yearOfPublishing}
                            </p>
                            <p>
                                <span className="font-medium mr-2">Rating:</span> {rating}
                            </p>
                            <ToastContainer></ToastContainer>
                            <div className="flex gap-4 mt-8">
                                <Link>
                                    <button
                                    onClick={()=>handleMarkAsRead(id)}
                                    className="bg-white border rounded-lg px-7 py-5 text-xl font-bold cursor-pointer">Read</button>
                                </Link>
                                <Link to="">
                                    <button 
                                    onClick={() => handleWishList(id)}
                                    className="bg-[#50B1C9] rounded-lg px-7 py-5 text-xl text-white font-bold cursor-pointer">Wish List</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
           </div>
        </section>
    );
};

export default BookDetails;
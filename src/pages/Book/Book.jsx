import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const Book = ({ book }) => {
    const{bookId, bookName, author, image, tags, category, rating } = book;
    console.log(book);

    return (
        <Link to={`/book-details/${bookId}`} className="card bg-base-100 shadow-sm p-6">
            <figure className="bg-gray-100 w-80 h-60 mx-auto">
                <img
                    src={image}
                    alt={bookName}
                    className=" h-48" />
            </figure>
            <div className="card-body">
                <div className="mb-4">
                    {
                        tags.map((tag, index) => <span 
                        key={index}
                        className="font-medium text-green-600 bg-green-100 mr-4 px-4 py-2 rounded-4xl">{tag}</span>)
                    }
                </div>
                <h2 className="card-title text-2xl">{bookName}</h2>
                <p>By: {author}</p>
                 <div class="divider"></div>
                <div className="card-actions justify-between">
                    <p className="">{category}</p>
                    <p className="flex justify-end items-center gap-2">{rating} <FaRegStar /></p>
                </div>
            </div>
        </Link>
    );
};

export default Book;
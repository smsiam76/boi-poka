
const ReadListBookCard = ({b}) => {
     const{ bookName, author, image, totalPages, rating } = b;
    return (
        <div className="card lg:card-side bg-base-100 shadow-sm p-6 mb-8">
            <figure className="w-60 h-60 bg-gray-100 rounded-2xl">
                <img
                className="w-32 h-40"
                    src={image}
                    alt="Album" />
            </figure>
            <div className="card-body">
                <h4 className="text-2xl mb-2">{bookName}</h4>
                <h5>{author}</h5>
                <span className="divider"></span>
                <p>Total Pages: {totalPages}</p>
                <p>Rating: {rating}</p>
            </div>
        </div>
    );
};

export default ReadListBookCard;
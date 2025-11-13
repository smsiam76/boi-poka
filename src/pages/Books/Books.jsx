import { useLoaderData } from "react-router";
import Book from "../Book/Book";
import { Suspense } from "react";

const Books = () => {
    const allBooks = useLoaderData();
   // console.log(allBooks);

    return (
        <section className="mb-12">
            <div className="max-w-7xl mx-auto gap-6">
                {/* Headline */}
                <div className="mb-8">
                    <h3 className="text-4xl text-center font-bold">Books</h3>
                </div>
                <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {
                            allBooks.map(book => <Book key={book.bookId} book={book}></Book>)
                        }
                    </div>
                </Suspense>
            </div>
        </section>
    );
};

export default Books;
import { useEffect, useState } from "react";
import { getStoredBook, getWishListBook } from "../../utility/addToDB";
import { useLoaderData } from "react-router";
import ReadListBookCard from "../ReadListBookCard/ReadListBookCard";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";


const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const [wishList, setWishList] = useState([]);
    const [sort, setSort] = useState([]);

    const books = useLoaderData();
    console.log(books);

    useEffect(() => {
        const storedBookData = getStoredBook();
        const convertedStoredBook = storedBookData.map(id => parseInt(id));
        const myReadList = books.filter(book => convertedStoredBook.includes(book.bookId));

        setReadList(myReadList);
    }, []);

    useEffect(() => {
        const stoedBookData = getWishListBook();
        const convertedStoredBook = stoedBookData.map(id => parseInt(id));
        const myWishList = books.filter(book => convertedStoredBook.includes(book.bookId))
        setWishList(myWishList);
    }, [])

    console.log(readList);
    console.log(wishList);

    const handleSort = (type) => {
        setSort(type);

        if(type === "pages"){
            const sortedByPage = [...readList].sort((a, b) => a.totalPages - b.totalPages);
            setReadList(sortedByPage);
            console.log(sortedByPage);
            
        }
        if(type === "rating"){
            const sortedByRatings = [...readList].sort((a, b) => a.rating - b. rating);
            setReadList(sortedByRatings);
        }
    }

    return (
        <section>
            <div className="max-w-7xl mx-auto">
                <h4 className="text-3xl font-bold text-center bg-gray-100 py-7 mb-8">Books</h4>

                <div className="mb-8">
                    <details className="dropdown">
                        <summary className="btn m-1">Sort By: {sort?sort:""}</summary>
                        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                            <li><a onClick={() => handleSort("pages")}>Pages</a></li>
                            <li><a onClick={()=> handleSort("rating")}>Rating</a></li>
                        </ul>
                    </details>
                </div>
                <Tabs>
                    <TabList role="tablist" className="Tabs tabs-lift mb-8">
                        <Tab className="tab tab-active text-lg">Read Books</Tab>
                        <Tab className="tab text-lg">My Wish List</Tab>
                    </TabList>
                    <TabPanel>
                        <div>
                            {
                                readList.map(b => <ReadListBookCard key={b.bookId} b={b} ></ReadListBookCard>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div>
                            {
                                wishList.map(b => <ReadListBookCard key={b.bookId} b={b} ></ReadListBookCard>)
                            }
                        </div>
                    </TabPanel>
                </Tabs>
            </div>
        </section>
    );
};

export default ReadList;
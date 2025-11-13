import { useNavigate } from "react-router";


const ErrorPage = () => {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate(-1);
    }
    return (
        <div className="h-screen flex items-center justify-center ">
           <div className="border-2 border-red-700 p-12 text-center rounded-2xl">
                 <h4 className="text-5xl text-red-700 mb-8">404 Page Not Found</h4>
                <button onClick={handleBack} className="btn btn-ghost text-red-600">Back</button>
           </div>
        </div>
    );
};

export default ErrorPage;
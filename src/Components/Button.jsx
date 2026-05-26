export function Button ({props}) {

    return(
        <>
            <button className="bg-indigo-400 border-solid border-indigo-500 border-5 rounded-md h-20 w-20 hover:bg-amber-500 transition m-10 flex justify-center items-center">{props}</button>
        </>
    )
}
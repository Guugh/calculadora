export function Button({children}) {

    return (
        <>
            <button className="bg-gray-400 py-5 aspect-square rounded-3xl shadow-lg hover:brightness-70 hover:cursor-pointer active:brightness-50 transition-all duration-100 text-2xl">{children}</button>
        </>
    )
}
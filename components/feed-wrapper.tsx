type Props = {
    children:React.ReactNode
}

export const FeedWrapper = ({children}:Props) =>{
    return(
        <div className="hidden lg:block w-[360px] sticky
         self-end bottom-6">
            <div className="min-h-[calc(100vh-48px)] sticky
            top-6 flex flex-col gap-y-4">
                {children}
            </div>
        </div>
    )
}
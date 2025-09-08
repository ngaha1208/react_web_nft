import { useLayoutEffect } from "react";

const useDocumentTitle = (title) => {
    useLayoutEffect(() => {
        if (title) {
            document.title = title;
        } else {
            document.title = "NganHa- NFTs";
        }
    }, [title]);
};

export default useDocumentTitle;

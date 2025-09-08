import "./styles/styles.scss";
import { useRoutes } from "react-router-dom";
import Layout from "./layout";
import {
    CollectionsPage,
    HomePage,
    ProductDetailPage,
    SearchPage,
} from "./pages";
import { I18nextProvider } from "react-i18next";
import i18n from "./language/LanguageSetting";

function App() {
    const routes = [
        {
            path: "/",
            element: <Layout />,
            children: [
                { index: true, element: <HomePage /> },

                // Item detail (2 dạng)
                { path: "item/:id", element: <ProductDetailPage /> },
                { path: "item/:address/:id", element: <ProductDetailPage /> },

                // Collections + Search
                { path: "trending", element: <CollectionsPage /> },
                { path: "search", element: <SearchPage /> },

                // Optional: 404 page
                // { path: '*', element: <NotFoundPage /> },
            ],
        },
    ];

    return <I18nextProvider i18n={i18n}>{useRoutes(routes)}</I18nextProvider>;
}

export default App;

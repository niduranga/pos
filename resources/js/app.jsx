import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './src/App.jsx';
import {Provider} from "react-redux";
import {persistor, store} from "./src/store/index.js";
import {PersistGate} from "redux-persist/integration/react";
import {BrowserRouter} from "react-router";

const container = document.getElementById('app');
const root = createRoot(container);
root.render(
    <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </PersistGate>
    </Provider>
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/dm-sans';
import ContentWarningProvider from './context/ContentWarningProvider.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <ContentWarningProvider>
                <App />
            </ContentWarningProvider>
        </BrowserRouter>
    </StrictMode>
);

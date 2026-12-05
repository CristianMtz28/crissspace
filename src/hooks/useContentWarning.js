import { useContext } from 'react';
import ContentWarningContext from '../context/ContentWarningContext';

function useContentWarning() {
    const context = useContext(ContentWarningContext);

    if (!context) {
        throw new Error(
            'useContentWarning debe utilizarse dentro de ContentWarningProvider'
        );
    }

    return context;
}

export default useContentWarning;
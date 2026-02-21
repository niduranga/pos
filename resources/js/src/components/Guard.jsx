import { useSelector } from 'react-redux';

export const HasPermission = ({ permission, children }) => {
    const { permissions } = useSelector((state) => state.auth);

    if (permissions.includes(permission)) {
        return children;
    }
    return null; // අවසර නැත්නම් කිසිවක් පෙන්වන්නේ නැත
};

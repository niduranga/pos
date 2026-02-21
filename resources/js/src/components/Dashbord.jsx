import React from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router'; // navigate කරන්න ඕනේ
import { fetchProducts } from './../store/slices/productSlice';
import { addToCart } from './../store/slices/cartSlice';
import { logout } from './../store/slices/authSlice'; // logout එක import කරගන්න
import { HasPermission } from './Guard';

const App = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Auth එකෙන් user ගේ විස්තර ගමු ලස්සනට පේන්න
    const { user } = useSelector((state) => state.auth);
    const { items, status } = useSelector((state) => state.products);
    const { cartItems } = useSelector((state) => state.cart);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    };

    // Logout Function එක
    const handleLogout = () => {
        if(window.confirm("Are you sure you want to logout?")) {
            dispatch(logout()); // Redux state එක clear කරයි
            localStorage.removeItem('persist:root');
            navigate('/');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            {/* Header Section with User Info & Logout */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f4f4f4', padding: '10px 20px', borderRadius: '8px', marginBottom: '20px' }}>
                <div>
                    <h2 style={{ margin: 0 }}>POS System</h2>
                    <small>Logged in as: <b>{user?.name} ({user?.role})</b></small>
                </div>
                <button
                    onClick={handleLogout}
                    style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}
                >
                    Logout
                </button>
            </div>

            {/* Admin ට විතරක් පේන අලුත් Product එකක් දාන Button එකක් */}
            <HasPermission permission="manage_products_create">
                <button style={{ marginBottom: '20px', backgroundColor: 'green', color: 'white', padding: '10px', border: 'none', borderRadius: '5px' }}>
                    + Add New Product (Admin Only)
                </button>
            </HasPermission>

            {status === 'loading' && <p>Loading Products...</p>}

            <div style={{ display: 'flex', gap: '20px' }}>
                {/* වම් පැත්ත: Products List */}
                <div style={{ width: '60%' }}>
                    <h3>Available Products</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        {items.map(product => (
                            <div key={product.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '5px' }}>
                                <strong>{product.name}</strong> <br/>
                                RS. {product.selling_price} <br/>

                                <div style={{ marginTop: '10px' }}>
                                    <HasPermission permission="manage_pos_screen">
                                        <button onClick={() => handleAddToCart(product)} style={{ cursor: 'pointer' }}>
                                            Add to Cart
                                        </button>
                                    </HasPermission>

                                    <HasPermission permission="manage_products_delete">
                                        <button style={{ marginLeft: '5px', color: 'red', cursor: 'pointer' }}>Delete</button>
                                    </HasPermission>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* දකුණු පැත්ත: Cart */}
                <div style={{ width: '40%', borderLeft: '2px solid #eee', paddingLeft: '20px' }}>
                    <h2>Current Order (Cart)</h2>
                    {cartItems.length === 0 ? <p>Your cart is empty</p> : (
                        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                            {cartItems.map(item => (
                                <p key={item.id} style={{ borderBottom: '1px dashed #eee', paddingBottom: '5px' }}>
                                    {item.name} x {item.quantity} = <b>RS. {item.selling_price * item.quantity}</b>
                                </p>
                            ))}
                        </div>
                    )}
                    <hr />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3>Total:</h3>
                        <h3 style={{ color: 'green' }}>RS. {cartItems.reduce((acc, item) => acc + (item.selling_price * item.quantity), 0)}</h3>
                    </div>

                    <HasPermission permission="manage_pos_screen">
                        <button
                            disabled={cartItems.length === 0}
                            style={{ width: '100%', padding: '15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
                        >
                            Complete Sale (Checkout)
                        </button>
                    </HasPermission>
                </div>
            </div>
        </div>
    );
};

export default App;

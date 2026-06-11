import React, { useState, useEffect, useMemo } from 'react';
import CustomCursor from './components/CustomCursor';
import LoginView from './components/LoginView';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import MainTabs from './components/MainTabs';
import ActionModals from './components/ActionModals';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notification, setNotification] = useState({ show: false, msg: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const [team, setTeam] = useState(() => JSON.parse(localStorage.getItem('team_data_v3')) || [{ id: 1, name: 'Sara Khan', role: 'Lead Designer' }, { id: 2, name: 'Zain Ahmed', role: 'React Developer' }]);
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('product_data_v3')) || [{ id: 1, name: 'Premium Laptop', stock: 5, price: '$1,200' }, { id: 2, name: 'Wireless Mouse', stock: 45, price: '$45' }]);

  useEffect(() => {
    localStorage.setItem('team_data_v3', JSON.stringify(team));
    localStorage.setItem('product_data_v3', JSON.stringify(products));
  }, [team, products]);

  const triggerNotif = (msg) => {
    setNotification({ show: true, msg });
    setTimeout(() => setNotification({ show: false, msg: '' }), 3000);
  };

  const [showMemberModal, setShowMemberModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  const handleEdit = (type, item) => {
    setEditingItem(item);
    setFormData(item);
    type === 'team' ? setShowMemberModal(true) : setShowProductModal(true);
  };

  const handleSaveMember = (e) => {
    e.preventDefault();
    editingItem ? setTeam(team.map(m => m.id === editingItem.id ? { ...formData, id: m.id } : m)) : setTeam([{ ...formData, id: Date.now() }, ...team]);
    triggerNotif(editingItem ? "Member Updated!" : "Member Added!");
    setShowMemberModal(false); setEditingItem(null);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    editingItem ? setProducts(products.map(p => p.id === editingItem.id ? { ...formData, id: p.id } : p)) : setProducts([{ ...formData, id: Date.now() }, ...products]);
    triggerNotif(editingItem ? "Product Updated!" : "Product Added!");
    setShowProductModal(false); setEditingItem(null);
  };

  const deleteItem = (type, id) => {
    type === 'team' ? setTeam(team.filter(m => m.id !== id)) : setProducts(products.filter(p => p.id !== id));
    triggerNotif("Item Deleted Successfully");
  };

  const handleLogin = () => {
    if (loginEmail.includes('@') && loginPassword.length >= 6) setIsLoggedIn(true);
    else triggerNotif("Invalid Credentials");
  };

  const filteredTeam = useMemo(() => team.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase())), [team, searchQuery]);
  const filteredProducts = useMemo(() => products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())), [products, searchQuery]);

  if (!isLoggedIn) return <LoginView darkMode={darkMode} setLoginEmail={setLoginEmail} setLoginPassword={setLoginPassword} handleLogin={handleLogin} />;

  return (
    <div className={`h-screen flex cursor-none overflow-hidden ${darkMode ? 'bg-[#091413] text-white' : 'bg-[#FFF9F0] text-[#2D3436]'}`}>
      <CustomCursor />
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activeTab={activeTab} setActiveTab={setActiveTab} darkMode={darkMode} setIsLoggedIn={setIsLoggedIn} />
      
      <main className="flex-1 h-full overflow-y-auto p-4 md:p-10">
        <TopHeader setSidebarOpen={setSidebarOpen} darkMode={darkMode} setDarkMode={setDarkMode} searchQuery={searchQuery} setSearchQuery={setSearchQuery} triggerNotif={triggerNotif} />
        <MainTabs activeTab={activeTab} darkMode={darkMode} products={products} team={team} filteredTeam={filteredTeam} filteredProducts={filteredProducts} handleEdit={handleEdit} deleteItem={deleteItem} setEditingItem={setEditingItem} setFormData={setFormData} setShowMemberModal={setShowMemberModal} setShowProductModal={setShowProductModal} triggerNotif={triggerNotif} />
      </main>

      <ActionModals showMemberModal={showMemberModal} setShowMemberModal={setShowMemberModal} showProductModal={showProductModal} setShowProductModal={setShowProductModal} editingItem={editingItem} formData={formData} setFormData={setFormData} handleSaveMember={handleSaveMember} handleSaveProduct={handleSaveProduct} darkMode={darkMode} />

      {notification.show && <div className="fixed bottom-10 right-10 bg-[#F59E0B] text-[#091413] px-8 py-4 rounded-2xl font-black shadow-2xl z-[99999] animate-bounce">{notification.msg}</div>}
    </div>
  );
}
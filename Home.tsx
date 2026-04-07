import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, DollarSign, Settings, X, Plus } from 'lucide-react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { Painting, Order } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', earnings: 4000 },
  { name: 'Tue', earnings: 3000 },
  { name: 'Wed', earnings: 2000 },
  { name: 'Thu', earnings: 2780 },
  { name: 'Fri', earnings: 1890 },
  { name: 'Sat', earnings: 2390 },
  { name: 'Sun', earnings: 3490 },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [activeView, setActiveView] = useState('Overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [editingPainting, setEditingPainting] = useState<Painting | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const handleEdit = (painting: Painting) => {
    setEditingPainting(painting);
    setPreviewUrls(painting.imageUrls);
    setIsAdding(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const urls = files.map(file => URL.createObjectURL(file as Blob));
      setPreviewUrls(urls);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      console.log('User:', user);
      if (!user) {
        navigate('/auth');
      } else if (!user.emailVerified && user.email !== 'franklinemose19@gmail.com') {
        console.log('Email not verified');
        setError('Please verify your email to access the admin dashboard.');
        navigate('/auth');
      } else if (user.email !== 'franklinemose19@gmail.com') {
        console.log('Email mismatch:', user.email);
        // TODO: Check Firestore for admin privileges
        setError('You do not have admin privileges.');
        navigate('/');
      } else {
        setLoading(false);
        fetchPaintings();
        fetchOrders();
      }
    }
  }, [navigate, user, authLoading]);

  const fetchPaintings = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'paintings'));
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Painting));
      setPaintings(data);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'paintings');
    }
  };

  const fetchOrders = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'orders'));
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Order));
      setOrders(data);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this painting?')) return;
    try {
      await deleteDoc(doc(db, 'paintings', id));
      fetchPaintings();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `paintings/${id}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUploading(true);
    const formData = new FormData(e.currentTarget);
    const files = formData.getAll('images') as File[];
    let imageUrls = editingPainting?.imageUrls || [];

    try {
      if (files.length > 0 && files[0].size > 0) {
        const newUrls = await Promise.all(
          files.map(async (file) => {
            const storageRef = ref(storage, `paintings/${Date.now()}_${file.name}`);
            const snapshot = await uploadBytes(storageRef, file);
            return await getDownloadURL(snapshot.ref);
          })
        );
        imageUrls = newUrls;
      }

      const paintingData = {
        title: formData.get('title'),
        artist: formData.get('artist'),
        price: Number(formData.get('price')),
        category: formData.get('category'),
        imageUrls,
        description: formData.get('description'),
      };

      if (editingPainting) {
        await updateDoc(doc(db, 'paintings', editingPainting.id), paintingData);
      } else {
        await addDoc(collection(db, 'paintings'), paintingData);
      }
      setEditingPainting(null);
      setIsAdding(false);
      setPreviewUrls([]);
      fetchPaintings();
    } catch (error) {
      handleFirestoreError(error, editingPainting ? OperationType.UPDATE : OperationType.CREATE, editingPainting ? `paintings/${editingPainting.id}` : 'paintings');
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="p-16 text-center text-white">Loading...</div>;
  if (error) return <div className="p-16 text-center text-red-500">{error}</div>;

  const menuItems = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'Products', icon: Package },
    { name: 'Orders', icon: ShoppingCart },
    { name: 'Customers', icon: Users },
    { name: 'Earnings', icon: DollarSign },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      <aside className="w-64 border-r border-[#222] p-6 bg-black">
        <h1 className="text-xl font-serif font-bold text-yellow-500 mb-10">PLAYGROUND ART</h1>
        <nav className="space-y-4">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveView(item.name)}
              className={`flex items-center gap-3 w-full p-3 rounded-lg ${activeView === item.name ? 'bg-yellow-500 text-black' : 'hover:bg-[#111]'}`}
            >
              <item.icon size={20} />
              {item.name}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-grow p-8">
        <h2 className="text-3xl font-bold mb-8">{activeView}</h2>
        
        {activeView === 'Overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Earnings', value: 'Sh2,450' },
                { label: 'Total Orders', value: '34' },
                { label: 'Total Customers', value: '21' },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#111] p-6 rounded-xl border border-[#333]">
                  <p className="text-gray-400 mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-yellow-500">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="bg-[#111] p-6 rounded-xl border border-[#333] h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip contentStyle={{ backgroundColor: '#111', border: 'none' }} />
                  <Line type="monotone" dataKey="earnings" stroke="#eab308" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeView === 'Products' && (
          <div>
            <button onClick={() => { setIsAdding(true); setPreviewUrls([]); }} className="flex items-center gap-2 bg-yellow-500 text-black px-6 py-2 rounded mb-8 font-medium">
              <Plus size={20} /> Add New Painting
            </button>
            {(isAdding || editingPainting) && (
              <form onSubmit={handleSubmit} className="bg-[#111] p-6 rounded-lg mb-8 space-y-4 border border-[#333]">
                <input name="title" defaultValue={editingPainting?.title} placeholder="Title" className="w-full p-2 border rounded bg-black" required />
                <input name="artist" defaultValue={editingPainting?.artist} placeholder="Artist" className="w-full p-2 border rounded bg-black" required />
                <input name="price" type="number" defaultValue={editingPainting?.price} placeholder="Price" className="w-full p-2 border rounded bg-black" required />
                <select name="category" defaultValue={editingPainting?.category} className="w-full p-2 border rounded bg-black" required>
                  <option value="Abstract">Abstract</option>
                  <option value="Portrait">Portrait</option>
                  <option value="Landscape">Landscape</option>
                  <option value="Modern">Modern</option>
                </select>
                <input name="images" type="file" accept="image/*" multiple onChange={handleFileChange} className="w-full p-2 border rounded bg-black" />
                {previewUrls.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {previewUrls.map((url, index) => (
                      <img key={index} src={url} alt="Preview" className="w-20 h-20 object-cover rounded" />
                    ))}
                  </div>
                )}
                <textarea name="description" defaultValue={editingPainting?.description} placeholder="Description" className="w-full p-2 border rounded bg-black" required />
                <div className="flex gap-4">
                  <button type="submit" className="bg-yellow-500 text-black px-6 py-2 rounded font-medium" disabled={uploading}>{uploading ? 'Uploading...' : 'Save'}</button>
                  <button type="button" onClick={() => { setEditingPainting(null); setIsAdding(false); setPreviewUrls([]); }} className="bg-gray-700 px-6 py-2 rounded font-medium" disabled={uploading}>Cancel</button>
                </div>
              </form>
            )}
            <div className="bg-[#111] rounded-xl border border-[#333] overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-[#222] text-gray-400">
                  <tr>
                    <th className="p-4 border-b border-[#333]">Title</th>
                    <th className="p-4 border-b border-[#333]">Artist</th>
                    <th className="p-4 border-b border-[#333]">Price</th>
                    <th className="p-4 border-b border-[#333]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paintings.map(painting => (
                    <tr key={painting.id} className="border-t border-[#333]">
                      <td className="p-4">{painting.title}</td>
                      <td className="p-4">{painting.artist}</td>
                      <td className="p-4">Sh{painting.price}</td>
                      <td className="p-4 flex gap-2">
                        <button onClick={() => handleEdit(painting)} className="text-blue-400">Edit</button>
                        <button onClick={() => handleDelete(painting.id)} className="text-red-400">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeView === 'Orders' && (
          <div className="bg-[#111] rounded-xl border border-[#333] overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-[#222] text-gray-400">
                <tr>
                  <th className="p-4 border-b border-[#333]">Customer</th>
                  <th className="p-4 border-b border-[#333]">Email</th>
                  <th className="p-4 border-b border-[#333]">Total</th>
                  <th className="p-4 border-b border-[#333]">Status</th>
                  <th className="p-4 border-b border-[#333]">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} className="border-t border-[#333]">
                    <td className="p-4">{order.customerName}</td>
                    <td className="p-4">{order.customerEmail}</td>
                    <td className="p-4">Sh{order.total.toFixed(2)}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${order.status === 'Completed' ? 'bg-green-900 text-green-300' : order.status === 'Pending' ? 'bg-yellow-900 text-yellow-300' : 'bg-red-900 text-red-300'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

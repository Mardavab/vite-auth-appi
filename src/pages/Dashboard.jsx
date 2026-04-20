import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, Activity, ShieldCheck } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, color }) => (
  <div className="glass" style={{ padding: '24px', flex: '1', minWidth: '240px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
      <div style={{ 
        background: `${color}15`, 
        color: color, 
        padding: '10px', 
        borderRadius: '12px' 
      }}>
        <Icon size={24} />
      </div>
      <span style={{ fontSize: '12px', color: '#10b981', fontWeight: '600' }}>+12%</span>
    </div>
    <h3 style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500', marginBottom: '4px' }}>{title}</h3>
    <p style={{ fontSize: '24px', fontWeight: '700' }}>{value}</p>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  
  // Obtener la cantidad real de usuarios registrados
  const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  const userCount = registeredUsers.length;

  return (
    <div className="animate-fade">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>Hola, {user?.name.split(' ')[0]} 👋</h1>
        <p style={{ color: 'var(--text-muted)' }}>Bienvenido de nuevo a tu panel de control.</p>
      </header>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
        <StatCard icon={Users} title="Usuarios Registrados" value={userCount.toString()} color="#6366f1" />
        <StatCard icon={Activity} title="Tasa de Crecimiento" value="18.5%" color="#a855f7" />
        <StatCard icon={ShieldCheck} title="Seguridad" value="Óptima" color="#10b981" />
      </div>

      <div className="glass" style={{ padding: '30px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Actividad Reciente</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: '15px', 
              background: 'rgba(255,255,255,0.02)', 
              borderRadius: '12px',
              border: '1px solid var(--glass-border)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--glass-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Activity size={18} color="var(--text-muted)" />
                </div>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600' }}>Sesión iniciada correctamente</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Hace {i * 10} minutos</p>
                </div>
              </div>
              <span style={{ fontSize: '12px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '4px 10px', borderRadius: '20px', fontWeight: '600' }}>Éxito</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

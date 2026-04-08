import { useNavigate, Link } from '@tanstack/react-router';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Dashboard.module.scss';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: '/login' });
  };

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className={styles.layout}>
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <span className={styles.brand}>
            <span className={styles.brandIcon}>₹</span>
            MyTaxCalculator
          </span>
          <div className={styles.navRight}>
            <div className={styles.userInfo}>
              <span className={styles.userAvatar}>
                {user ? getInitials(user.fullName) : '?'}
              </span>
              <span className={styles.userName}>{user?.fullName}</span>
            </div>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.welcomeSection}>
          <h1 className={styles.welcomeTitle}>Welcome back, {user?.fullName}!</h1>
          <p className={styles.welcomeSubtitle}>
            Compare your tax liability under Old and New tax regimes.
          </p>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>📋</div>
            <p className={styles.statLabel}>Old Regime — Monthly Tax</p>
            <p className={styles.statValue}>--</p>
            <p className={styles.statHint}>Enter salary to calculate</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>📊</div>
            <p className={styles.statLabel}>New Regime — Monthly Tax</p>
            <p className={styles.statValue}>--</p>
            <p className={styles.statHint}>Enter salary to calculate</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>💰</div>
            <p className={styles.statLabel}>Old Regime — In-hand (Monthly)</p>
            <p className={styles.statValue}>--</p>
            <p className={styles.statHint}>After tax deduction</p>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>💵</div>
            <p className={styles.statLabel}>New Regime — In-hand (Monthly)</p>
            <p className={styles.statValue}>--</p>
            <p className={styles.statHint}>After tax deduction</p>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Tax Calculation</h2>
          <p className={styles.placeholder}>
            <Link to="/ctc" className="inline-block rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white no-underline shadow-md transition-all hover:shadow-lg hover:brightness-110">
              Enter Annual CTC
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

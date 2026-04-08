import { useState, useEffect } from 'react';
import { useNavigate, Link } from '@tanstack/react-router';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import { taxApi } from '../../lib/tax-api';
import styles from './CTCForm.module.scss';

export default function CTCFormPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [annualCTC, setAnnualCTC] = useState('');

  const { data: ctcData } = useQuery({
    queryKey: ['ctc'],
    queryFn: taxApi.getCTC,
  });

  useEffect(() => {
    if (ctcData?.annualCTC != null) {
      setAnnualCTC(String(ctcData.annualCTC));
    }
  }, [ctcData]);

  const saveMutation = useMutation({
    mutationFn: taxApi.saveCTC,
  });

  const handleLogout = () => {
    logout();
    navigate({ to: '/login' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = parseFloat(annualCTC);
    if (isNaN(value) || value < 0) return;
    saveMutation.mutate({ annualCTC: value });
  };

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className={styles.layout}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brandIcon}>₹</span>
            MyTaxCalculator
          </Link>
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
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol className={styles.breadcrumbList}>
            <li>
              <Link to="/" className={styles.breadcrumbLink}>
                <svg className={styles.breadcrumbIcon} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7A1 1 0 003 11h1v6a1 1 0 001 1h4a1 1 0 001-1v-3h2v3a1 1 0 001 1h4a1 1 0 001-1v-6h1a1 1 0 00.707-1.707l-7-7z" />
                </svg>
              </Link>
            </li>
            <li>
              <svg className={styles.breadcrumbSeparator} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <Link to="/" className={styles.breadcrumbLink}>Dashboard</Link>
            </li>
            <li>
              <svg className={styles.breadcrumbSeparator} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
              </svg>
            </li>
            <li className={styles.breadcrumbCurrent}>Annual CTC</li>
          </ol>
        </nav>

        {/* Form Card */}
        <div className={styles.formCard}>
          <h1 className={styles.formTitle}>Enter Annual CTC</h1>
          <p className={styles.formSubtitle}>
            Provide your annual Cost to Company to calculate tax under both regimes.
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.fieldGroup}>
              <label htmlFor="annualCTC" className={styles.label}>
                Annual CTC (₹)
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputPrefix}>₹</span>
                <input
                  id="annualCTC"
                  type="number"
                  min="0"
                  step="1"
                  required
                  placeholder="e.g. 1200000"
                  value={annualCTC}
                  onChange={e => setAnnualCTC(e.target.value)}
                  className={styles.input}
                />
              </div>
              <p className={styles.fieldHint}>
                Enter total annual package including all components.
              </p>
            </div>

            <div className={styles.actions}>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={saveMutation.isPending}
              >
                {saveMutation.isPending ? 'Saving...' : 'Save CTC'}
              </button>
              <Link to="/" className={styles.cancelButton}>
                Cancel
              </Link>
            </div>

            {saveMutation.isSuccess && (
              <p className={styles.successMessage}>
                ✓ {saveMutation.data.message}
              </p>
            )}
            {saveMutation.isError && (
              <p className={styles.errorMessage}>
                Failed to save. Please try again.
              </p>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}

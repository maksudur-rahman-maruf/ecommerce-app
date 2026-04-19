export default function Message({ type = 'info', children }) {
  const styles = {
    info: 'bg-blue-50 text-blue-800 border-blue-200',
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  };
  return (
    <div className={`border rounded-md px-4 py-3 text-sm ${styles[type]}`}>
      {children}
    </div>
  );
}

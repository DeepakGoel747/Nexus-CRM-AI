import ReactDOM from 'react-dom/client';
import NexusApp from './NexusApp';
import './nexus.css';

const root = document.getElementById('root');

if (root) {
  ReactDOM.createRoot(root).render(<NexusApp />);
}

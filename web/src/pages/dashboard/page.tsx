import { useNavigate } from 'react-router-dom';
import DashboardSection from '../../components/sections/DashboardSection';
import Layout from '../../components/Layout';

export default function Dashboard() {
  const navigate = useNavigate();
  return <Layout><DashboardSection /></Layout>;
}


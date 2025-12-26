import { useNavigate } from 'react-router-dom';
import SettingsSection from '../../components/sections/SettingsSection';
import Layout from '../../components/Layout';

export default function Profile() {
  const navigate = useNavigate();
  return <Layout><SettingsSection /></Layout>;
}


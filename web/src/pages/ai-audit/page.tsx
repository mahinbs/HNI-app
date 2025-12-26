import { useNavigate } from 'react-router-dom';
import AIAuditSection from '../../components/sections/AIAuditSection';
import Layout from '../../components/Layout';

export default function AIAudit() {
  const navigate = useNavigate();
  return <Layout><AIAuditSection /></Layout>;
}


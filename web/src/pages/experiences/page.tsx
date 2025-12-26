import { useNavigate } from 'react-router-dom';
import ExperiencesSection from '../../components/sections/ExperiencesSection';
import Layout from '../../components/Layout';

export default function Experiences() {
  const navigate = useNavigate();
  return <Layout><ExperiencesSection /></Layout>;
}


// Dados institucionais reais da SkyMed — fonte única de verdade.
// Usados em todas as páginas e componentes.

export const site = {
  name: 'SkyMed',
  legalName: 'SkyMed Comércio & Serviços LTDA',
  tagline: 'Engenharia Clínica',
  description:
    'Soluções completas em engenharia clínica para hospitais e clínicas: manutenção, calibração, gestão e locação de equipamentos médicos.',
  foundedYear: 2015,

  email: 'tecnica@engskymed.com.br',
  phoneDisplay: '(21) 98485-4354',
  // E.164 sem símbolos, para links wa.me / tel:
  phoneRaw: '5521984854354',
  whatsapp: 'https://wa.me/5521984854354',
  instagram: '#',
  linkedin: '#',

  address: {
    line1: 'Rua Raimundo de Farias, S/N — LT 6 QD 36, Ampliação',
    city: 'Itaboraí - RJ',
    cep: 'CEP 24808-320',
  },
  hours: 'Segunda a sexta, das 08h às 17h',

  // Mapa embed (centralizado em Itaboraí/RJ)
  mapsQuery: 'Rua Raimundo de Farias, Ampliação, Itaboraí - RJ, 24808-320',

  // Credenciamento em metrologia legal junto ao IPEM-RJ.
  ipem: {
    short: 'Registrada no IPEM-RJ',
    eyebrow: 'Metrologia legal · IPEM-RJ',
    title: 'Empresa registrada no IPEM-RJ',
    text:
      'A SkyMed é registrada no IPEM-RJ para a manutenção de balanças e esfigmomanômetros — instrumentos sujeitos à metrologia legal, que exigem verificação após cada reparo. Isso assegura medições válidas e em conformidade com a legislação.',
    instruments: ['Balanças', 'Esfigmomanômetros'],
  },
} as const;

export type Site = typeof site;

// Helper para montar link de WhatsApp com mensagem pré-preenchida.
export function whatsappLink(message: string): string {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Navegação principal — reutilizada no header e no rodapé.
export const nav = [
  { label: 'Início', href: '/' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
] as const;

// Os quatro serviços principais — fonte única usada na Home e na página de Serviços.
export const services = [
  {
    slug: 'manutencao',
    icon: 'ph-wrench',
    image: '/images/manutencao.webp',
    title: 'Manutenção Especializada',
    short:
      'Manutenção preventiva e corretiva de equipamentos hospitalares, seguindo as normas técnicas vigentes para reduzir paradas e manter a operação segura.',
    bullets: [
      'Manutenção preventiva programada',
      'Manutenção corretiva com agilidade',
      'Laudos e registros técnicos de cada intervenção',
      'Acompanhamento do histórico do equipamento',
    ],
  },
  {
    slug: 'calibracao',
    icon: 'ph-activity',
    image: '/images/calibracao.webp',
    title: 'Calibração de Precisão',
    short:
      'Calibração de equipamentos médicos com rastreabilidade metrológica, garantindo medições confiáveis e seguras para o cuidado ao paciente.',
    bullets: [
      'Calibração com rastreabilidade metrológica',
      'Emissão de certificados e relatórios',
      'Ajuste e verificação de parâmetros críticos',
      'Periodicidade planejada conforme o uso',
    ],
  },
  {
    slug: 'engenharia-clinica',
    icon: 'ph-users-three',
    image: '/images/engenharia-clinica.webp',
    title: 'Gestão em Engenharia Clínica',
    short:
      'Gestão do parque tecnológico hospitalar: inventário, planejamento e apoio técnico para decisões de manutenção e aquisição de equipamentos.',
    bullets: [
      'Inventário e gestão do parque de equipamentos',
      'Planejamento de manutenções e trocas',
      'Apoio técnico a decisões de compra',
      'Consultoria especializada e personalizada',
    ],
  },
  {
    slug: 'locacao',
    icon: 'ph-clipboard-text',
    image: '/images/locacao.webp',
    title: 'Locação de Equipamentos',
    short:
      'Locação de equipamentos hospitalares calibrados e prontos para uso, garantindo a continuidade do atendimento durante manutenções ou demandas extras.',
    bullets: [
      'Equipamentos calibrados e prontos para uso',
      'Substituição durante manutenções',
      'Atendimento a demandas sazonais',
      'Flexibilidade de prazos',
    ],
  },
] as const;

// Modalidades de gestão em engenharia clínica.
// Conteúdo educativo sobre os modelos do mercado; a SkyMed atua na terceirizada total.
export const managementModels = [
  {
    icon: 'ph-buildings',
    title: 'Gestão Terceirizada (Total)',
    text:
      'A SkyMed assume integralmente a gestão do parque tecnológico do hospital ou clínica — da manutenção e calibração à documentação técnica e ao planejamento, com indicadores e responsabilidade ponta a ponta.',
    skymed: true,
  },
  {
    icon: 'ph-users-three',
    title: 'Gestão Mista (Híbrida)',
    text:
      'Modelo compartilhado: a engenharia clínica da própria instituição é complementada por uma equipe especializada externa em demandas pontuais ou de maior complexidade.',
    skymed: false,
  },
  {
    icon: 'ph-hospital',
    title: 'Gestão Própria (Interna)',
    text:
      'A instituição mantém sua própria equipe de engenharia clínica, responsável por gerir internamente todo o parque de equipamentos médico-hospitalares.',
    skymed: false,
  },
] as const;

// Diferenciais — como os clientes avaliam a SkyMed (do site original).
export const differentiators = [
  {
    icon: 'ph-check-circle',
    title: 'Competentes & Qualificados',
    text:
      'Equipe de engenheiros e técnicos especializados em engenharia clínica, sempre atualizada sobre as tecnologias e as normas do setor.',
  },
  {
    icon: 'ph-shield-check',
    title: 'Confiáveis',
    text:
      'Priorizamos a segurança e a qualidade em cada serviço prestado, com atendimento ágil quando a sua operação mais precisa.',
  },
  {
    icon: 'ph-handshake',
    title: 'Parceiros',
    text:
      'Acreditamos em relacionamentos duradouros: laudos e relatórios técnicos claros que apoiam as decisões da sua instituição.',
  },
] as const;

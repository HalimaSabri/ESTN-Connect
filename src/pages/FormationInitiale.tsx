import { Header } from '@/components/Header';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, Users } from 'lucide-react';

const FormationInitiale = () => {
  const { t, language } = useLanguage();

  const majors = [
    {
      id: 'rt',
      code: 'RT',
      name: {
        fr: 'Réseaux et Télécommunication',
        ar: 'الشبكات والاتصالات',
        en: 'Networks and Telecommunications'
      },
      description: {
        fr: 'Formation aux technologies des réseaux et systèmes de télécommunication',
        ar: 'تدريب على تكنولوجيا الشبكات وأنظمة الاتصالات',
        en: 'Training in network technologies and telecommunication systems'
      },
      duration: '2 ans',
      capacity: '60 étudiants',
      degree: 'DUT'
    },
    {
      id: 'mgpdi',
      code: 'MGPDI',
      name: {
        fr: 'Marketing et Gestion des Projets Digitaux Innovants',
        ar: 'التسويق وإدارة المشاريع الرقمية المبتكرة',
        en: 'Marketing and Innovative Digital Project Management'
      },
      description: {
        fr: 'Formation au marketing digital et à la gestion de projets innovants',
        ar: 'تدريب على التسويق الرقمي وإدارة المشاريع المبتكرة',
        en: 'Training in digital marketing and innovative project management'
      },
      duration: '2 ans',
      capacity: '50 étudiants',
      degree: 'DUT'
    },
    {
      id: 'mlt',
      code: 'MLT',
      name: {
        fr: 'Management Logistique et Transport',
        ar: 'إدارة اللوجستيات والنقل',
        en: 'Logistics and Transport Management'
      },
      description: {
        fr: 'Formation à la gestion des chaînes logistiques et des transports',
        ar: 'تدريب على إدارة سلاسل التوريد والنقل',
        en: 'Training in supply chain and transport management'
      },
      duration: '2 ans',
      capacity: '55 étudiants',
      degree: 'DUT'
    },
    {
      id: 'fbtd',
      code: 'FBTD',
      name: {
        fr: 'Finance, Banque et Transformation Digitale',
        ar: 'المالية والبنوك والتحول الرقمي',
        en: 'Finance, Banking and Digital Transformation'
      },
      description: {
        fr: 'Formation aux métiers de la finance et de la banque digitale',
        ar: 'تدريب على مهارات التمويل والبنوك الرقمية',
        en: 'Training in finance and digital banking professions'
      },
      duration: '2 ans',
      capacity: '45 étudiants',
      degree: 'DUT'
    },
    {
      id: 'ilcs',
      code: 'ILCS',
      name: {
        fr: 'Ingénierie Logiciel et Cybersecurity',
        ar: 'هندسة البرمجيات والأمن السيبراني',
        en: 'Software Engineering and Cybersecurity'
      },
      description: {
        fr: 'Formation au développement logiciel et à la sécurité informatique',
        ar: 'تدريب على تطوير البرمجيات والأمن السيبراني',
        en: 'Training in software development and cybersecurity'
      },
      duration: '2 ans',
      capacity: '70 étudiants',
      degree: 'DUT'
    },
    {
      id: 'gccd',
      code: 'GCCD',
      name: {
        fr: 'Génie civil – Construction Durable',
        ar: 'الهندسة المدنية - البناء المستدام',
        en: 'Civil Engineering - Sustainable Construction'
      },
      description: {
        fr: 'Formation aux techniques de construction durable et génie civil',
        ar: 'تدريب على تقنيات البناء المستدام والهندسة المدنية',
        en: 'Training in sustainable construction and civil engineering techniques'
      },
      duration: '2 ans',
      capacity: '40 étudiants',
      degree: 'DUT'
    },
    {
      id: 'idsd',
      code: 'IDSD',
      name: {
        fr: 'Informatique Décisionnelle et Sciences des Données',
        ar: 'المعلوماتية القرارية وعلوم البيانات',
        en: 'Business Intelligence and Data Science'
      },
      description: {
        fr: 'Formation à l\'analyse de données et à l\'informatique décisionnelle',
        ar: 'تدريب على تحليل البيانات والمعلوماتية القرارية',
        en: 'Training in data analysis and business intelligence'
      },
      duration: '2 ans',
      capacity: '65 étudiants',
      degree: 'DUT'
    },
    {
      id: 'gee',
      code: 'GEE',
      name: {
        fr: 'Génie de l\'Eau et de l\'Environnement',
        ar: 'هندسة المياه والبيئة',
        en: 'Water and Environmental Engineering'
      },
      description: {
        fr: 'Formation aux technologies de l\'eau et de l\'environnement',
        ar: 'تدريب على تكنولوجيا المياه والبيئة',
        en: 'Training in water and environmental technologies'
      },
      duration: '2 ans',
      capacity: '35 étudiants',
      degree: 'DUT'
    },
    {
      id: 'gitam',
      code: 'GITAM',
      name: {
        fr: 'Génie industriel 4.0 et Techniques Avancées de la Maintenance',
        ar: 'الهندسة الصناعية 4.0 وتقنيات الصيانة المتقدمة',
        en: 'Industrial Engineering 4.0 and Advanced Maintenance Techniques'
      },
      description: {
        fr: 'Formation à l\'industrie 4.0 et aux techniques de maintenance avancées',
        ar: 'تدريب على الصناعة 4.0 وتقنيات الصيانة المتقدمة',
        en: 'Training in Industry 4.0 and advanced maintenance techniques'
      },
      duration: '2 ans',
      capacity: '48 étudiants',
      degree: 'DUT'
    },
    {
      id: 'wm',
      code: 'WM',
      name: {
        fr: 'Web Marketing',
        ar: 'التسويق الإلكتروني',
        en: 'Web Marketing'
      },
      description: {
        fr: 'Formation aux stratégies de marketing digital et web',
        ar: 'تدريب على استراتيجيات التسويق الرقمي والويب',
        en: 'Training in digital and web marketing strategies'
      },
      duration: '2 ans',
      capacity: '52 étudiants',
      degree: 'DUT'
    },
    {
      id: 'dawm',
      code: 'DAWM',
      name: {
        fr: 'Développement d\'Applications Web & Mobile',
        ar: 'تطوير تطبيقات الويب والموبايل',
        en: 'Web & Mobile Application Development'
      },
      description: {
        fr: 'Formation au développement d\'applications web et mobiles',
        ar: 'تدريب على تطوير تطبيقات الويب والموبايل',
        en: 'Training in web and mobile application development'
      },
      duration: '2 ans',
      capacity: '68 étudiants',
      degree: 'DUT'
    },
    {
      id: 'iaid',
      code: 'IAID',
      name: {
        fr: 'Intelligence Artificielle et Ingénierie des Données',
        ar: 'الذكاء الاصطناعي وهندسة البيانات',
        en: 'Artificial Intelligence and Data Engineering'
      },
      description: {
        fr: 'Formation à l\'IA et à l\'ingénierie des données',
        ar: 'تدريب على الذكاء الاصطناعي وهندسة البيانات',
        en: 'Training in AI and data engineering'
      },
      duration: '2 ans',
      capacity: '58 étudiants',
      degree: 'DUT'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 pt-64 pb-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-brown-800 mb-4">
            {t('formationInitiale')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('formationInitialeDescription')}
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="text-center">
            <CardContent className="pt-6">
              <BookOpen className="h-12 w-12 text-brown-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-brown-800 mb-2">12</h3>
              <p className="text-muted-foreground">{t('majorsCount')}</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Clock className="h-12 w-12 text-brown-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-brown-800 mb-2">2 ans</h3>
              <p className="text-muted-foreground">{t('duration')}</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="pt-6">
              <Users className="h-12 w-12 text-brown-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-brown-800 mb-2">DUT</h3>
              <p className="text-muted-foreground">{t('degree')}</p>
            </CardContent>
          </Card>
        </div>

        {/* Majors Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-brown-800 text-2xl">
              {t('availableMajors')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-brown-200">
                  <TableHead className="text-brown-800">{t('code')}</TableHead>
                  <TableHead className="text-brown-800">{t('majorName')}</TableHead>
                  <TableHead className="text-brown-800">{t('description')}</TableHead>
                  <TableHead className="text-brown-800">{t('duration')}</TableHead>
                  <TableHead className="text-brown-800">{t('capacity')}</TableHead>
                  <TableHead className="text-brown-800">{t('actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {majors.map((major) => (
                  <TableRow key={major.id} className="hover:bg-brown-50">
                    <TableCell className="font-medium text-brown-700">
                      <Badge variant="secondary" className="bg-brown-100 text-brown-800">
                        {major.code}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-brown-800 font-medium">
                      {major.name[language]}
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-xs">
                      {major.description[language]}
                    </TableCell>
                    <TableCell className="text-brown-700">
                      {major.duration}
                    </TableCell>
                    <TableCell className="text-brown-700">
                      {major.capacity}
                    </TableCell>
                    <TableCell>
                      <Link
                        to={`/formations/initiale/${major.id}`}
                        className="inline-flex items-center px-4 py-2 bg-brown-600 hover:bg-brown-700 text-white rounded-md transition-colors"
                      >
                        {t('viewDetails')}
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default FormationInitiale;

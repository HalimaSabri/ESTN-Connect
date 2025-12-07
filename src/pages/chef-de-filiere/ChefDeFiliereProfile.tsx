import { ChefDeFiliereHeader } from "@/components/ChefDeFiliereHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { User, Mail, Phone, MapPin, Calendar, Edit, Save, X, Camera, Award, BookOpen, Users, Clock, Plus } from 'lucide-react';

interface ProfileInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  birthDate: string;
  department: string;
  position: string;
  specialization: string;
  experience: string;
  education: string;
  bio: string;
  office: string;
  officeHours: string;
  research: string[];
  publications: number;
  studentsSupervised: number;
  modulesTaught: number;
}

const ChefDeFiliereProfile = () => {
  const { language, t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<ProfileInfo>({
    firstName: 'Dr. Ahmed',
    lastName: 'Benali',
    email: 'ahmed.benali@estn.ma',
    phone: '+212 522-123-456',
    address: language === 'fr' ? '123 Avenue des Sciences, Rabat, Maroc' : 
              language === 'ar' ? '123 شارع العلوم، الرباط، المغرب' : 
              '123 Science Avenue, Rabat, Morocco',
    birthDate: '1975-03-15',
    department: language === 'fr' ? 'Informatique et Réseaux' : 
                 language === 'ar' ? 'المعلوماتية والشبكات' : 
                 'Computer Science and Networks',
    position: language === 'fr' ? 'Chef de Filière' : 
               language === 'ar' ? 'رئيس التخصص' : 
               'Department Head',
    specialization: language === 'fr' ? 'Intelligence Artificielle et Systèmes distribués' : 
                      language === 'ar' ? 'الذكاء الاصطناعي والأنظمة الموزعة' : 
                      'Artificial Intelligence and Distributed Systems',
    experience: '15',
    education: language === 'fr' ? 
      'Ph.D. en Informatique - Université Mohammed V (2008)\nMaster en Réseaux - EMI (2004)\nLicence en Informatique - FSR (2002)' :
      language === 'ar' ? 
      'دكتوراه في المعلوماتية - جامعة محمد الخامس (2008)\nماجستير في الشبكات - EMI (2004)\nإجازة في المعلوماتية - FSR (2002)' :
      'Ph.D. in Computer Science - Mohammed V University (2008)\nMaster in Networks - EMI (2004)\nBachelor in Computer Science - FSR (2002)',
    bio: language === 'fr' ? 
      'Professeur et chercheur en informatique avec plus de 15 ans d\'expérience dans l\'enseignement et la recherche. Spécialisé en intelligence artificielle et systèmes distribués, je dirige le département d\'Informatique et Réseaux depuis 5 ans. Passionné par l\'innovation pédagogique et l\'intégration des nouvelles technologies dans l\'enseignement supérieur.' :
      language === 'ar' ? 
      'أستاذ وباحث في المعلوماتية مع أكثر من 15 عاماً من الخبرة في التعليم والبحث. متخصص في الذكاء الاصطناعي والأنظمة الموزعة، أدير قسم المعلوماتية والشبكات منذ 5 سنوات. شغوف بالابتكار التربوي وتكامل التقنيات الجديدة في التعليم العالي.' :
      'Professor and researcher in computer science with over 15 years of experience in teaching and research. Specialized in artificial intelligence and distributed systems, I have been heading the Computer Science and Networks department for 5 years. Passionate about pedagogical innovation and integration of new technologies in higher education.',
    office: 'B-203',
    officeHours: language === 'fr' ? 'Lundi-Vendredi: 10:00-12:00, 14:00-16:00' : 
                 language === 'ar' ? 'الإثنين-الجمعة: 10:00-12:00, 14:00-16:00' : 
                 'Monday-Friday: 10:00-12:00, 14:00-16:00',
    research: [
      language === 'fr' ? 'Machine Learning et Deep Learning' : 
      language === 'ar' ? 'التعلم الآلي والتعلم العميق' : 
      'Machine Learning and Deep Learning',
      language === 'fr' ? 'Systèmes distribués et Cloud Computing' : 
      language === 'ar' ? 'الأنظمة الموزعة والحوسبة السحابية' : 
      'Distributed Systems and Cloud Computing',
      language === 'fr' ? 'Sécurité des réseaux' : 
      language === 'ar' ? 'أمن الشبكات' : 
      'Network Security'
    ],
    publications: 25,
    studentsSupervised: 12,
    modulesTaught: 8
  });

  const [originalProfile] = useState<ProfileInfo>({ ...editedProfile });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    alert(language === 'fr' ? 'Profil mis à jour avec succès!' : 
          language === 'ar' ? 'تم تحديث الملف الشخصي بنجاح!' : 
          'Profile updated successfully!');
  };

  const handleCancel = () => {
    setEditedProfile({ ...originalProfile });
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof ProfileInfo, value: string) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleResearchChange = (index: number, value: string) => {
    const newResearch = [...editedProfile.research];
    newResearch[index] = value;
    setEditedProfile(prev => ({
      ...prev,
      research: newResearch
    }));
  };

  const addResearchArea = () => {
    setEditedProfile(prev => ({
      ...prev,
      research: [...prev.research, '']
    }));
  };

  const removeResearchArea = (index: number) => {
    setEditedProfile(prev => ({
      ...prev,
      research: prev.research.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <ChefDeFiliereHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {language === 'fr' ? 'Mon Profil' : language === 'ar' ? 'ملفي الشخصي' : 'My Profile'}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg border-brown-200 overflow-hidden">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="relative inline-block mb-4">
                      <div className="w-32 h-32 bg-brown-200 rounded-full flex items-center justify-center mx-auto">
                        <User className="w-16 h-16 text-brown-600" />
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="absolute bottom-0 right-0 bg-white shadow-md"
                      >
                        <Camera className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      {editedProfile.firstName} {editedProfile.lastName}
                    </h2>
                    <p className="text-gray-600 mb-4">{editedProfile.position}</p>
                    <p className="text-sm text-gray-500 mb-6">{editedProfile.department}</p>
                    
                    <div className="space-y-3 text-left">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{editedProfile.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{editedProfile.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{editedProfile.address}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">
                          {new Date(editedProfile.birthDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-blue-600">{editedProfile.publications}</div>
                          <div className="text-xs text-gray-600">
                            {language === 'fr' ? 'Publications' : language === 'ar' ? 'منشورات' : 'Publications'}
                          </div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-600">{editedProfile.studentsSupervised}</div>
                          <div className="text-xs text-gray-600">
                            {language === 'fr' ? 'Encadrés' : language === 'ar' ? 'مشرفين' : 'Supervised'}
                          </div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-purple-600">{editedProfile.modulesTaught}</div>
                          <div className="text-xs text-gray-600">
                            {language === 'fr' ? 'Modules' : language === 'ar' ? 'وحدات' : 'Modules'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Information Cards */}
            <div className="lg:col-span-2 space-y-6">
              {/* Professional Information */}
              <Card className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-blue-50 border-b border-blue-200">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-xl font-bold text-blue-800">
                      {language === 'fr' ? 'Informations Professionnelles' : language === 'ar' ? 'المعلومات المهنية' : 'Professional Information'}
                    </CardTitle>
                    {!isEditing ? (
                      <Button variant="outline" onClick={handleEdit}>
                        <Edit className="w-4 h-4 mr-2" />
                        {language === 'fr' ? 'Modifier' : language === 'ar' ? 'تعديل' : 'Edit'}
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                          <Save className="w-4 h-4 mr-2" />
                          {language === 'fr' ? 'Sauvegarder' : language === 'ar' ? 'حفظ' : 'Save'}
                        </Button>
                        <Button variant="outline" onClick={handleCancel}>
                          <X className="w-4 h-4 mr-2" />
                          {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Département' : language === 'ar' ? 'القسم' : 'Department'}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedProfile.department}
                          onChange={(e) => handleInputChange('department', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.department}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Poste' : language === 'ar' ? 'المنصب' : 'Position'}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedProfile.position}
                          onChange={(e) => handleInputChange('position', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.position}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Spécialisation' : language === 'ar' ? 'التخصص' : 'Specialization'}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedProfile.specialization}
                          onChange={(e) => handleInputChange('specialization', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.specialization}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Années d\'expérience' : language === 'ar' ? 'سنوات الخبرة' : 'Years of Experience'}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedProfile.experience}
                          onChange={(e) => handleInputChange('experience', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.experience} {language === 'fr' ? 'ans' : language === 'ar' ? 'سنوات' : 'years'}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Biography */}
              <Card className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-purple-50 border-b border-purple-200">
                  <CardTitle className="text-xl font-bold text-purple-800">
                    {language === 'fr' ? 'Biographie' : language === 'ar' ? 'السيرة الذاتية' : 'Biography'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {isEditing ? (
                    <textarea
                      value={editedProfile.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      rows={6}
                    />
                  ) : (
                    <p className="text-gray-700 whitespace-pre-line">{editedProfile.bio}</p>
                  )}
                </CardContent>
              </Card>

              {/* Education */}
              <Card className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-green-50 border-b border-green-200">
                  <CardTitle className="text-xl font-bold text-green-800">
                    {language === 'fr' ? 'Formation' : language === 'ar' ? 'التعليم' : 'Education'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {isEditing ? (
                    <textarea
                      value={editedProfile.education}
                      onChange={(e) => handleInputChange('education', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      rows={4}
                    />
                  ) : (
                    <p className="text-gray-700 whitespace-pre-line">{editedProfile.education}</p>
                  )}
                </CardContent>
              </Card>

              {/* Research Areas */}
              <Card className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-orange-50 border-b border-orange-200">
                  <CardTitle className="text-xl font-bold text-orange-800">
                    {language === 'fr' ? 'Domaines de recherche' : language === 'ar' ? 'مجالات البحث' : 'Research Areas'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {isEditing ? (
                    <div className="space-y-3">
                      {editedProfile.research.map((area, index) => (
                        <div key={index} className="flex gap-2">
                          <input
                            type="text"
                            value={area}
                            onChange={(e) => handleResearchChange(index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                          />
                          <Button
                            variant="outline"
                            onClick={() => removeResearchArea(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button variant="outline" onClick={addResearchArea}>
                        <Plus className="w-4 h-4 mr-2" />
                        {language === 'fr' ? 'Ajouter un domaine' : language === 'ar' ? 'إضافة مجال' : 'Add Area'}
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {editedProfile.research.map((area, index) => (
                        <span key={index} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full">
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Office Information */}
              <Card className="shadow-lg border-brown-200 overflow-hidden">
                <CardHeader className="bg-brown-50 border-b border-brown-200">
                  <CardTitle className="text-xl font-bold text-brown-800">
                    {language === 'fr' ? 'Informations de contact' : language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Email' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editedProfile.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.email}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Téléphone' : language === 'ar' ? 'الهاتف' : 'Phone'}
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editedProfile.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.phone}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Adresse' : language === 'ar' ? 'العنوان' : 'Address'}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedProfile.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.address}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {language === 'fr' ? 'Bureau' : language === 'ar' ? 'المكتب' : 'Office'}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedProfile.office}
                          onChange={(e) => handleInputChange('office', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                        />
                      ) : (
                        <p className="text-gray-800">{editedProfile.office}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'fr' ? 'Heures de bureau' : language === 'ar' ? 'ساعات المكتب' : 'Office Hours'}
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedProfile.officeHours}
                        onChange={(e) => handleInputChange('officeHours', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brown-500"
                      />
                    ) : (
                      <p className="text-gray-800">{editedProfile.officeHours}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChefDeFiliereProfile;

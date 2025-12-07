import { StudentHeader } from "@/components/StudentHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Mail, Phone, Calendar, MapPin, BookOpen, Award, Edit2, Save, Camera, Lock, Eye, EyeOff } from "lucide-react";

interface StudentProfile {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    birthDate: string;
    photo: string;
  };
  academicInfo: {
    studentId: string;
    filiere: string;
    level: string;
    registrationDate: string;
    currentYear: string;
    credits: number;
  };
  administrativeInfo: {
    cniNumber: string;
    cniExpiryDate: string;
    emergencyContact: {
      name: string;
      phone: string;
      relationship: string;
    };
    healthInsurance: string;
    scholarship: boolean;
  };
}

const StudentProfile = () => {
  const { language, t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [profile, setProfile] = useState<StudentProfile>({
    personalInfo: {
      firstName: 'Ahmed',
      lastName: 'Ben Ali',
      email: 'ahmed.benali@estn.ma',
      phone: '+212 6 12 34 56 78',
      address: language === 'fr' ? '123 Rue Mohammed V, Casablanca 20000' : language === 'ar' ? '123 شارع محمد الخامس، الدار البيضاء 20000' : '123 Mohammed V Street, Casablanca 20000',
      birthDate: '15/03/2002',
      photo: '/uploads/student_photo.jpg'
    },
    academicInfo: {
      studentId: 'ESTN2024-DAWM-001',
      filiere: language === 'fr' ? 'Développement d\'Applications Web & Mobile' : language === 'ar' ? 'تطوير تطبيقات الويب والموبايل' : 'Web & Mobile Application Development',
      level: '3ème année',
      registrationDate: '15/09/2022',
      currentYear: '2024-2025',
      credits: 45
    },
    administrativeInfo: {
      cniNumber: 'AB123456',
      cniExpiryDate: '25/12/2028',
      emergencyContact: {
        name: 'Fatima Ben Ali',
        phone: '+212 6 98 76 54 32',
        relationship: language === 'fr' ? 'Mère' : language === 'ar' ? 'الأم' : 'Mother'
      },
      healthInsurance: 'CNSS-2024-001',
      scholarship: true
    }
  });

  const [tempProfile, setTempProfile] = useState<StudentProfile>(profile);

  const handleEdit = () => {
    setIsEditing(true);
    setTempProfile(profile);
  };

  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
    alert(language === 'fr' ? 'Profil mis à jour avec succès!' :
          language === 'ar' ? 'تم تحديث الملف الشخصي بنجاح!' :
          'Profile updated successfully!');
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert(language === 'fr' ? 'Les mots de passe ne correspondent pas!' :
            language === 'ar' ? 'كلمات المرور غير متطابقة!' :
            'Passwords do not match!');
      return;
    }
    
    // In a real app, this would update the password
    alert(language === 'fr' ? 'Mot de passe changé avec succès!' :
          language === 'ar' ? 'تم تغيير كلمة المرور بنجاح!' :
          'Password changed successfully!');
    
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowPasswordForm(false);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, this would upload the photo
      alert(language === 'fr' ? 'Photo téléchargée avec succès!' :
            language === 'ar' ? 'تم تحميل الصورة بنجاح!' :
            'Photo uploaded successfully!');
    }
  };

  return (
    <div className={`min-h-screen bg-background ${language === 'ar' ? 'rtl' : ''}`}>
      <StudentHeader />
      
      <section className="pt-64">
        <div className="container mx-auto px-4 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-brown-800 mb-4">
              {t('profile')}
            </h1>
            <div className="w-24 h-1 bg-brown-600 mx-auto"></div>
          </div>

          {/* Profile Header */}
          <Card className="shadow-lg border-brown-200 mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Photo */}
                <div className="relative">
                  <div className="w-32 h-32 bg-brown-200 rounded-full flex items-center justify-center">
                    <User className="w-16 h-16 text-brown-600" />
                  </div>
                  {isEditing && (
                    <label className="absolute bottom-0 right-0 bg-brown-600 text-white p-2 rounded-full cursor-pointer hover:bg-brown-700">
                      <Camera className="w-4 h-4" />
                      <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                    </label>
                  )}
                </div>
                
                {/* Basic Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold text-brown-800 mb-2">
                    {profile.personalInfo.firstName} {profile.personalInfo.lastName}
                  </h2>
                  <p className="text-gray-600 mb-2">{profile.personalInfo.email}</p>
                  <p className="text-sm text-gray-600 mb-4">
                    {language === 'fr' ? 'ID Étudiant' : language === 'ar' ? 'رقم الطالب' : 'Student ID'}: {profile.academicInfo.studentId}
                  </p>
                  
                  <div className="flex gap-2 justify-center md:justify-start">
                    {!isEditing ? (
                      <Button onClick={handleEdit} className="flex items-center gap-2">
                        <Edit2 className="w-4 h-4" />
                        {language === 'fr' ? 'Modifier le profil' : language === 'ar' ? 'تعديل الملف الشخصي' : 'Edit Profile'}
                      </Button>
                    ) : (
                      <>
                        <Button onClick={handleSave} className="flex items-center gap-2">
                          <Save className="w-4 h-4" />
                          {language === 'fr' ? 'Enregistrer' : language === 'ar' ? 'حفظ' : 'Save'}
                        </Button>
                        <Button variant="outline" onClick={handleCancel}>
                          {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                        </Button>
                      </>
                    )}
                    <Button variant="outline" onClick={() => setShowPasswordForm(true)} className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      {language === 'fr' ? 'Changer le mot de passe' : language === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Personal Information */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-brown-50 border-b border-brown-200">
                <CardTitle className="text-xl font-bold text-brown-800 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  {language === 'fr' ? 'Informations Personnelles' : language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Prénom' : language === 'ar' ? 'الاسم الأول' : 'First Name'}
                  </label>
                  <Input
                    value={isEditing ? tempProfile.personalInfo.firstName : profile.personalInfo.firstName}
                    onChange={(e) => setTempProfile({
                      ...tempProfile,
                      personalInfo: { ...tempProfile.personalInfo, firstName: e.target.value }
                    })}
                    disabled={!isEditing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Nom' : language === 'ar' ? 'اسم العائلة' : 'Last Name'}
                  </label>
                  <Input
                    value={isEditing ? tempProfile.personalInfo.lastName : profile.personalInfo.lastName}
                    onChange={(e) => setTempProfile({
                      ...tempProfile,
                      personalInfo: { ...tempProfile.personalInfo, lastName: e.target.value }
                    })}
                    disabled={!isEditing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Email' : language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <Input
                    type="email"
                    value={isEditing ? tempProfile.personalInfo.email : profile.personalInfo.email}
                    onChange={(e) => setTempProfile({
                      ...tempProfile,
                      personalInfo: { ...tempProfile.personalInfo, email: e.target.value }
                    })}
                    disabled={!isEditing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Téléphone' : language === 'ar' ? 'الهاتف' : 'Phone'}
                  </label>
                  <Input
                    value={isEditing ? tempProfile.personalInfo.phone : profile.personalInfo.phone}
                    onChange={(e) => setTempProfile({
                      ...tempProfile,
                      personalInfo: { ...tempProfile.personalInfo, phone: e.target.value }
                    })}
                    disabled={!isEditing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Adresse' : language === 'ar' ? 'العنوان' : 'Address'}
                  </label>
                  <Input
                    value={isEditing ? tempProfile.personalInfo.address : profile.personalInfo.address}
                    onChange={(e) => setTempProfile({
                      ...tempProfile,
                      personalInfo: { ...tempProfile.personalInfo, address: e.target.value }
                    })}
                    disabled={!isEditing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {language === 'fr' ? 'Date de naissance' : language === 'ar' ? 'تاريخ الميلاد' : 'Birth Date'}
                  </label>
                  <Input
                    value={isEditing ? tempProfile.personalInfo.birthDate : profile.personalInfo.birthDate}
                    onChange={(e) => setTempProfile({
                      ...tempProfile,
                      personalInfo: { ...tempProfile.personalInfo, birthDate: e.target.value }
                    })}
                    disabled={!isEditing}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-brown-50 border-b border-brown-200">
                <CardTitle className="text-xl font-bold text-brown-800 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  {language === 'fr' ? 'Informations Académiques' : language === 'ar' ? 'المعلومات الأكاديمية' : 'Academic Information'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {language === 'fr' ? 'ID Étudiant' : language === 'ar' ? 'رقم الطالب' : 'Student ID'}
                    </p>
                    <p className="font-medium">{profile.academicInfo.studentId}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {language === 'fr' ? 'Filière' : language === 'ar' ? 'التخصص' : 'Major'}
                    </p>
                    <p className="font-medium">{profile.academicInfo.filiere}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {language === 'fr' ? 'Niveau' : language === 'ar' ? 'المستوى' : 'Level'}
                    </p>
                    <p className="font-medium">{profile.academicInfo.level}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {language === 'fr' ? 'Date d\'inscription' : language === 'ar' ? 'تاريخ التسجيل' : 'Registration Date'}
                    </p>
                    <p className="font-medium">{profile.academicInfo.registrationDate}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {language === 'fr' ? 'Année en cours' : language === 'ar' ? 'السنة الحالية' : 'Current Year'}
                    </p>
                    <p className="font-medium">{profile.academicInfo.currentYear}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">
                      {language === 'fr' ? 'Crédits obtenus' : language === 'ar' ? 'الاعتمادات المكتسبة' : 'Credits Earned'}
                    </p>
                    <p className="font-medium">{profile.academicInfo.credits} {language === 'fr' ? 'crédits' : language === 'ar' ? 'اعتماد' : 'credits'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Administrative Information */}
            <Card className="shadow-lg border-brown-200">
              <CardHeader className="bg-brown-50 border-b border-brown-200">
                <CardTitle className="text-xl font-bold text-brown-800 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  {language === 'fr' ? 'Informations Administratives' : language === 'ar' ? 'المعلومات الإدارية' : 'Administrative Information'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    {language === 'fr' ? 'Numéro CNI' : language === 'ar' ? 'رقم البطاقة الوطنية' : 'CNI Number'}
                  </p>
                  <p className="font-medium">{profile.administrativeInfo.cniNumber}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    {language === 'fr' ? 'Date d\'expiration CNI' : language === 'ar' ? 'تاريخ انتهاء البطاقة' : 'CNI Expiry Date'}
                  </p>
                  <p className="font-medium">{profile.administrativeInfo.cniExpiryDate}</p>
                </div>
                
                <div className="pt-4 border-t">
                  <p className="text-sm font-medium text-gray-700 mb-3">
                    {language === 'fr' ? 'Contact d\'urgence' : language === 'ar' ? 'الاتصال في حالات الطوارئ' : 'Emergency Contact'}
                  </p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-gray-600">
                        {language === 'fr' ? 'Nom' : language === 'ar' ? 'الاسم' : 'Name'}
                      </p>
                      <p className="font-medium">{profile.administrativeInfo.emergencyContact.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        {language === 'fr' ? 'Téléphone' : language === 'ar' ? 'الهاتف' : 'Phone'}
                      </p>
                      <p className="font-medium">{profile.administrativeInfo.emergencyContact.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        {language === 'fr' ? 'Relation' : language === 'ar' ? 'العلاقة' : 'Relationship'}
                      </p>
                      <p className="font-medium">{profile.administrativeInfo.emergencyContact.relationship}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    {language === 'fr' ? 'Assurance maladie' : language === 'ar' ? 'التأمين الصحي' : 'Health Insurance'}
                  </p>
                  <p className="font-medium">{profile.administrativeInfo.healthInsurance}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-1">
                    {language === 'fr' ? 'Bourse d\'études' : language === 'ar' ? 'منحة دراسية' : 'Scholarship'}
                  </p>
                  <p className="font-medium">
                    {profile.administrativeInfo.scholarship ? 
                      (language === 'fr' ? 'Oui' : language === 'ar' ? 'نعم' : 'Yes') :
                      (language === 'fr' ? 'Non' : language === 'ar' ? 'لا' : 'No')
                    }
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Password Change Modal */}
          {showPasswordForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <Card className="w-full max-w-md mx-4">
                <CardHeader>
                  <CardTitle>
                    {language === 'fr' ? 'Changer le mot de passe' : language === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <label className="block text-sm font-medium mb-2">
                      {language === 'fr' ? 'Mot de passe actuel' : language === 'ar' ? 'كلمة المرور الحالية' : 'Current Password'}
                    </label>
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder={language === 'fr' ? 'Entrez le mot de passe actuel' : language === 'ar' ? 'أدخل كلمة المرور الحالية' : 'Enter current password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-9 text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  
                  <div className="relative">
                    <label className="block text-sm font-medium mb-2">
                      {language === 'fr' ? 'Nouveau mot de passe' : language === 'ar' ? 'كلمة المرور الجديدة' : 'New Password'}
                    </label>
                    <Input
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder={language === 'fr' ? 'Entrez le nouveau mot de passe' : language === 'ar' ? 'أدخل كلمة المرور الجديدة' : 'Enter new password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-9 text-gray-600"
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'fr' ? 'Confirmer le mot de passe' : language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                    </label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={language === 'fr' ? 'Confirmez le nouveau mot de passe' : language === 'ar' ? 'أكد كلمة المرور الجديدة' : 'Confirm new password'}
                    />
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handlePasswordChange} className="flex-1">
                      {language === 'fr' ? 'Changer' : language === 'ar' ? 'تغيير' : 'Change'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowPasswordForm(false);
                        setCurrentPassword('');
                        setNewPassword('');
                        setConfirmPassword('');
                      }}
                      className="flex-1"
                    >
                      {language === 'fr' ? 'Annuler' : language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default StudentProfile;
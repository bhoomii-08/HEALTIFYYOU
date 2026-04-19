/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Dumbbell, 
  Utensils, 
  Bot, 
  User, 
  Menu, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  Activity, 
  Clock, 
  Star, 
  LogOut,
  ChevronRight,
  TrendingUp,
  Brain,
  Mail,
  Smartphone,
  ChevronDown,
  Trophy,
  Target,
  Scale,
  Zap,
  Droplets,
  Calendar,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface UserProfile {
  name: string;
  email?: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  weight: number;
  height: number;
  weightUnit: 'kg' | 'lb';
  heightUnit: 'cm' | 'ft';
  bmi: number;
  goal: 'Lose Weight' | 'Build Muscle' | 'Stay Fit' | 'Improve Endurance' | 'Gain Weight';
  targetWeight: number;
  timeline: '1' | '3' | '6' | '12';
  activityLevel: 'Sedentary' | 'Light' | 'Moderate' | 'Very Active' | 'Athlete';
  dietaryPrefs: string[];
  allergies: string[];
  waterGoal: number;
  dailyCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
  isComplete: boolean;
  authMethod: 'Google' | 'Guest' | null;
}

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  dob: '',
  gender: 'Male',
  weight: 70,
  height: 170,
  weightUnit: 'kg',
  heightUnit: 'cm',
  bmi: 0,
  goal: 'Stay Fit',
  targetWeight: 70,
  timeline: '3',
  activityLevel: 'Moderate',
  dietaryPrefs: [],
  allergies: [],
  waterGoal: 2.5,
  dailyCalories: 2000,
  macros: { protein: 30, carbs: 45, fats: 25 },
  isComplete: false,
  authMethod: null
};

function LoginScreen({ onLogin, onBack }: { onLogin: (p: UserProfile) => void, onBack: () => void }) {
  const [isSimulating, setIsSimulating] = useState(false);

  const handleGoogleSignIn = () => {
    setIsSimulating(true);
    // Simulate a Google login flow
    setTimeout(() => {
      onLogin({
        ...DEFAULT_PROFILE,
        name: 'Alex Johnson',
        email: 'alex.j@gmail.com',
        authMethod: 'Google'
      });
    }, 1500);
  };

  const handleGuestSignIn = () => {
    onLogin({
      ...DEFAULT_PROFILE,
      name: 'Guest User',
      authMethod: 'Guest'
    });
  };

  return (
    <div className="min-h-screen bg-app-bg flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/10 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/10 rounded-full blur-[120px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-app-card border border-app-border rounded-[2.5rem] p-10 relative z-10 shadow-3xl overflow-hidden"
      >
        <button onClick={onBack} className="absolute top-8 left-8 text-app-dim hover:text-white transition-colors">
           <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="text-center mt-4">
           <div className="w-20 h-20 bg-brand-primary rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-brand-primary/30">
              <Activity className="text-app-bg w-10 h-10" />
           </div>
           <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Healthify<span className="text-brand-primary">You</span></h1>
           <p className="text-app-dim font-medium tracking-wide">Your AI Health Companion</p>
        </div>

        <div className="mt-16 space-y-4">
          <button 
            onClick={handleGoogleSignIn}
            disabled={isSimulating}
            className="w-full flex items-center justify-center gap-4 bg-white text-gray-900 py-4 rounded-2xl font-bold transition-all hover:bg-gray-100 active:scale-95 disabled:opacity-50"
          >
            {isSimulating ? (
              <div className="w-6 h-6 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign in with Google
              </>
            )}
          </button>

          <button 
            onClick={handleGuestSignIn}
            className="w-full bg-app-card text-white py-4 rounded-2xl font-bold border border-app-border transition-all hover:bg-white/5 active:scale-95"
          >
            Continue as Guest
          </button>
        </div>

        <p className="mt-12 text-center text-app-dim text-[10px] font-black uppercase tracking-[0.2em] px-8">
           By continuing, you agree to HealthifyYou's Terms of Service and Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
}

function OnboardingWizard({ user, onComplete }: { user: UserProfile, onComplete: (p: UserProfile) => void }) {
   const [step, setStep] = useState(1);
   const [profile, setProfile] = useState<UserProfile>(user);

   const nextStep = () => setStep(s => s + 1);
   const prevStep = () => setStep(s => s - 1);

   const calculateBMI = (w: number, h: number, wUnit: 'kg' | 'lb', hUnit: 'cm' | 'ft') => {
      let weightInKg = wUnit === 'kg' ? w : w * 0.453592;
      let heightInM = hUnit === 'cm' ? h / 100 : (h * 30.48) / 100;
      return parseFloat((weightInKg / (heightInM * heightInM)).toFixed(1));
   };

   const getBMICategory = (bmi: number) => {
      if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' };
      if (bmi < 25) return { label: 'Normal', color: 'text-brand-primary', bg: 'bg-brand-primary/10', border: 'border-brand-primary/20' };
      if (bmi < 30) return { label: 'Overweight', color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20' };
      return { label: 'Obese', color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' };
   };

   const calculateResults = () => {
      const age = new Date().getFullYear() - new Date(profile.dob).getFullYear();
      let weightInKg = profile.weightUnit === 'kg' ? profile.weight : profile.weight * 0.453592;
      let heightInCm = profile.heightUnit === 'cm' ? profile.height : profile.height * 30.48;
      
      let bmr = (10 * weightInKg) + (6.25 * heightInCm) - (5 * age);
      bmr += (profile.gender === 'Male' ? 5 : (profile.gender === 'Female' ? -161 : -78));

      const multipliers = {
         'Sedentary': 1.2,
         'Light': 1.375,
         'Moderate': 1.55,
         'Very Active': 1.725,
         'Athlete': 1.9
      };

      let tdee = bmr * multipliers[profile.activityLevel];
      
      if (profile.goal === 'Lose Weight') tdee -= 500;
      if (profile.goal === 'Gain Weight' || profile.goal === 'Build Muscle') tdee += 300;

      const dailyCalories = Math.round(tdee);
      const macros = {
         protein: Math.round((dailyCalories * 0.3) / 4),
         carbs: Math.round((dailyCalories * 0.45) / 4),
         fats: Math.round((dailyCalories * 0.25) / 9)
      };

      const finalProfile = { ...profile, dailyCalories, macros, isComplete: true };
      onComplete(finalProfile);
   };

   return (
      <div className="min-h-screen bg-app-bg text-white font-sans overflow-y-auto pb-20">
         <div className="max-w-xl mx-auto px-6 py-12">
            {/* Progress Bar */}
            <div className="mb-12">
               <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-app-dim">Step {step} of 4</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary">
                    {step === 1 ? 'Personal Basics' : step === 2 ? 'Body Metrics' : step === 3 ? 'Mission & Goals' : 'Lifestyle Prefs'}
                  </span>
               </div>
               <div className="h-1 bg-app-card rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: '25%' }}
                    animate={{ width: `${step * 25}%` }}
                    className="h-full bg-brand-primary shadow-[0_0_10px_rgba(0,200,83,0.5)]"
                  ></motion.div>
               </div>
            </div>

            <AnimatePresence mode="wait">
               {step === 1 && (
                  <motion.div 
                    key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                     <div className="text-center mb-10">
                        <h2 className="text-3xl font-black tracking-tight mb-2 uppercase">Your Basics</h2>
                        <p className="text-app-dim text-sm">Let's start with the fundamental metrics.</p>
                     </div>

                     <div className="space-y-6">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Full Name</label>
                           <input 
                             type="text" 
                             value={profile.name}
                             onChange={(e) => setProfile({...profile, name: e.target.value})}
                             placeholder="Enter your name"
                             className="w-full bg-app-card border border-app-border rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary transition-all font-bold"
                           />
                        </div>

                        <div className="space-y-2">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Date of Birth</label>
                           <div className="relative">
                              <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-app-dim" />
                              <input 
                                type="date" 
                                value={profile.dob}
                                onChange={(e) => setProfile({...profile, dob: e.target.value})}
                                className="w-full bg-app-card border border-app-border rounded-2xl pl-16 pr-6 py-4 text-white focus:outline-none focus:border-brand-primary transition-all font-bold"
                              />
                           </div>
                        </div>

                        <div className="space-y-2">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Gender</label>
                           <div className="grid grid-cols-3 gap-3">
                              {['Male', 'Female', 'Other'].map(g => (
                                 <button 
                                   key={g} 
                                   onClick={() => setProfile({...profile, gender: g as any})}
                                   className={`py-4 rounded-xl font-bold border transition-all ${profile.gender === g ? 'bg-brand-primary border-brand-primary text-app-bg' : 'bg-app-card border-app-border text-app-dim hover:border-white/20'}`}
                                 >
                                    {g}
                                 </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </motion.div>
               )}

               {step === 2 && (
                  <motion.div 
                    key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                     <div className="text-center mb-10">
                        <h2 className="text-3xl font-black tracking-tight mb-2 uppercase">Body Stats</h2>
                        <p className="text-app-dim text-sm">Precise measurements lead to precise plans.</p>
                     </div>

                     <div className="space-y-10">
                        <div className="space-y-4">
                           <div className="flex justify-between items-center ml-4">
                              <label className="text-[10px] font-black uppercase tracking-widest text-app-dim">Weight</label>
                              <div className="bg-app-card rounded-lg p-1 border border-app-border flex">
                                 {['kg', 'lb'].map(unit => (
                                    <button 
                                      key={unit}
                                      onClick={() => setProfile({...profile, weightUnit: unit as any})}
                                      className={`px-3 py-1 rounded-md text-[10px] font-black uppercase transition-all ${profile.weightUnit === unit ? 'bg-white text-app-bg shadow-sm' : 'text-app-dim'}`}
                                    >
                                       {unit}
                                    </button>
                                 ))}
                              </div>
                           </div>
                           <input 
                             type="number" 
                             value={profile.weight}
                             onChange={(e) => setProfile({...profile, weight: parseFloat(e.target.value)})}
                             className="w-full bg-app-card border border-app-border rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary transition-all font-bold text-2xl text-center"
                           />
                        </div>

                        <div className="space-y-4">
                           <div className="flex justify-between items-center ml-4">
                              <label className="text-[10px] font-black uppercase tracking-widest text-app-dim">Height</label>
                              <div className="bg-app-card rounded-lg p-1 border border-app-border flex">
                                 {['cm', 'ft'].map(unit => (
                                    <button 
                                      key={unit}
                                      onClick={() => setProfile({...profile, heightUnit: unit as any})}
                                      className={`px-3 py-1 rounded-md text-[10px] font-black uppercase transition-all ${profile.heightUnit === unit ? 'bg-white text-app-bg shadow-sm' : 'text-app-dim'}`}
                                    >
                                       {unit}
                                    </button>
                                 ))}
                              </div>
                           </div>
                           <input 
                             type="number" 
                             value={profile.height}
                             onChange={(e) => setProfile({...profile, height: parseFloat(e.target.value)})}
                             className="w-full bg-app-card border border-app-border rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary transition-all font-bold text-2xl text-center"
                           />
                        </div>

                        {/* BMI Display */}
                        {(() => {
                           const bmi = calculateBMI(profile.weight, profile.height, profile.weightUnit, profile.heightUnit);
                           const cat = getBMICategory(bmi);
                           return (
                              <div className={`p-8 rounded-3xl border ${cat.bg} ${cat.border} text-center`}>
                                 <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">Calculated BMI</p>
                                 <p className={`text-6xl font-black ${cat.color} mb-2 tracking-tighter`}>{bmi}</p>
                                 <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 ${cat.bg} ${cat.color}`}>
                                    {cat.label}
                                 </span>
                              </div>
                           );
                        })()}
                     </div>
                  </motion.div>
               )}

               {step === 3 && (
                  <motion.div 
                    key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                     <div className="text-center mb-10">
                        <h2 className="text-3xl font-black tracking-tight mb-2 uppercase">Mission & Goals</h2>
                        <p className="text-app-dim text-sm">Where do you want to be?</p>
                     </div>

                     <div className="space-y-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           {[
                              { id: 'Lose Weight', icon: Target },
                              { id: 'Build Muscle', icon: Dumbbell },
                              { id: 'Stay Fit', icon: Zap },
                              { id: 'Improve Endurance', icon: Activity },
                              { id: 'Gain Weight', icon: Scale }
                           ].map(goal => (
                              <button 
                                key={goal.id}
                                onClick={() => setProfile({...profile, goal: goal.id as any})}
                                className={`flex flex-col items-center justify-center p-6 rounded-3xl border transition-all space-y-3 ${profile.goal === goal.id ? 'bg-brand-primary border-brand-primary text-app-bg shadow-xl' : 'bg-app-card border-app-border text-white hover:border-white/20'}`}
                              >
                                 <goal.icon className={`w-8 h-8 ${profile.goal === goal.id ? 'text-app-bg' : 'text-brand-primary'}`} />
                                 <span className="font-black uppercase text-[10px] tracking-widest">{goal.id}</span>
                              </button>
                           ))}
                        </div>

                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Target Weight ({profile.weightUnit})</label>
                           <input 
                             type="number" 
                             value={profile.targetWeight}
                             onChange={(e) => setProfile({...profile, targetWeight: parseFloat(e.target.value)})}
                             className="w-full bg-app-card border border-app-border rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary transition-all font-bold text-2xl text-center"
                           />
                        </div>

                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Timeline (months)</label>
                           <div className="grid grid-cols-4 gap-3">
                              {['1', '3', '6', '12'].map(t => (
                                 <button 
                                   key={t}
                                   onClick={() => setProfile({...profile, timeline: t as any})}
                                   className={`py-4 rounded-xl font-bold border transition-all ${profile.timeline === t ? 'bg-brand-primary border-brand-primary text-app-bg' : 'bg-app-card border-app-border text-app-dim hover:border-white/20'}`}
                                 >
                                    {t}m
                                 </button>
                              ))}
                           </div>
                        </div>

                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Activity Level</label>
                           <div className="grid grid-cols-1 gap-3">
                              {['Sedentary', 'Light', 'Moderate', 'Very Active', 'Athlete'].map(l => (
                                 <button 
                                   key={l}
                                   onClick={() => setProfile({...profile, activityLevel: l as any})}
                                   className={`py-4 px-6 rounded-xl font-bold border transition-all text-left flex justify-between items-center ${profile.activityLevel === l ? 'bg-brand-primary border-brand-primary text-app-bg' : 'bg-app-card border-app-border text-app-dim hover:border-white/20'}`}
                                 >
                                    <span>{l}</span>
                                    {profile.activityLevel === l && <CheckCircle2 className="w-5 h-5" />}
                                 </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </motion.div>
               )}

               {step === 4 && (
                  <motion.div 
                    key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                     <div className="text-center mb-10">
                        <h2 className="text-3xl font-black tracking-tight mb-2 uppercase">Lifestyle & Habits</h2>
                        <p className="text-app-dim text-sm">Personalizing your recommendations.</p>
                     </div>

                     <div className="space-y-10">
                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Dietary Preference</label>
                           <div className="flex flex-wrap gap-3">
                              {['No Preference', 'Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Gluten-Free'].map(pref => (
                                 <button 
                                   key={pref}
                                   onClick={() => {
                                      const current = profile.dietaryPrefs;
                                      if (current.includes(pref)) {
                                         setProfile({...profile, dietaryPrefs: current.filter(p => p !== pref)});
                                      } else {
                                         setProfile({...profile, dietaryPrefs: [...current, pref]});
                                      }
                                   }}
                                   className={`px-6 py-3 rounded-full font-bold border transition-all text-xs uppercase tracking-widest ${profile.dietaryPrefs.includes(pref) ? 'bg-brand-primary border-brand-primary text-app-bg' : 'bg-app-card border-app-border text-app-dim hover:border-white/20'}`}
                                 >
                                    {pref}
                                 </button>
                              ))}
                           </div>
                        </div>

                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-widest text-app-dim ml-4">Allergies</label>
                           <div className="flex flex-wrap gap-3">
                              {['Nuts', 'Dairy', 'Gluten', 'Soy', 'Eggs', 'None'].map(all => (
                                 <button 
                                   key={all}
                                   onClick={() => {
                                      const current = profile.allergies;
                                      if (all === 'None') {
                                         setProfile({...profile, allergies: ['None']});
                                      } else if (current.includes(all)) {
                                         setProfile({...profile, allergies: current.filter(a => a !== all)});
                                      } else {
                                         setProfile({...profile, allergies: [...current.filter(a => a !== 'None'), all]});
                                      }
                                   }}
                                   className={`px-6 py-3 rounded-full font-bold border transition-all text-xs uppercase tracking-widest ${profile.allergies.includes(all) ? 'bg-brand-primary border-brand-primary text-app-bg' : 'bg-app-card border-app-border text-app-dim hover:border-white/20'}`}
                                 >
                                    {all}
                                 </button>
                              ))}
                           </div>
                        </div>

                        <div className="space-y-6">
                           <div className="flex justify-between items-center ml-4">
                              <label className="text-[10px] font-black uppercase tracking-widest text-app-dim">Daily Water Goal (Liters)</label>
                              <span className="text-brand-primary font-black text-xl">{profile.waterGoal}L</span>
                           </div>
                           <input 
                             type="range" 
                             min="1" 
                             max="5" 
                             step="0.5"
                             value={profile.waterGoal}
                             onChange={(e) => setProfile({...profile, waterGoal: parseFloat(e.target.value)})}
                             className="w-full h-2 bg-app-card rounded-lg appearance-none cursor-pointer accent-brand-primary"
                           />
                           <div className="flex justify-between text-[10px] font-black text-app-dim uppercase">
                              <span>1L</span>
                              <span>3L</span>
                              <span>5L</span>
                           </div>
                        </div>
                     </div>
                  </motion.div>
               )}

               {step === 5 && (
                  <motion.div 
                    key="step5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
                    className="space-y-8"
                  >
                     <div className="text-center mb-10">
                        <div className="w-20 h-20 bg-brand-primary/10 border border-brand-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                           <Trophy className="w-10 h-10 text-brand-primary" />
                        </div>
                        <h2 className="text-3xl font-black tracking-tight mb-2 uppercase">Your Blueprint</h2>
                        <p className="text-app-dim text-sm">AI optimized for {profile.name}.</p>
                     </div>

                     <div className="space-y-6">
                        <div className="bg-app-card border border-app-border rounded-[2.5rem] p-10 text-center">
                           <p className="text-[10px] font-black uppercase tracking-[0.2em] text-app-dim mb-4">Daily Calorie Target</p>
                           <h3 className="text-6xl font-black text-brand-primary tracking-tighter mb-4 animate-pulse">
                              {profile.dailyCalories} <span className="text-2xl font-light text-app-dim">kcal</span>
                           </h3>
                           
                           <div className="grid grid-cols-3 gap-4 mt-12 pb-8 border-b border-app-border">
                              <div>
                                 <p className="text-[8px] font-black text-app-dim uppercase tracking-widest mb-2 font-bold">Protein</p>
                                 <p className="text-2xl font-bold text-white">{profile.macros.protein}g</p>
                              </div>
                              <div>
                                 <p className="text-[8px] font-black text-app-dim uppercase tracking-widest mb-2">Carbs</p>
                                 <p className="text-2xl font-bold text-white">{profile.macros.carbs}g</p>
                              </div>
                              <div>
                                 <p className="text-[8px] font-black text-app-dim uppercase tracking-widest mb-2">Fats</p>
                                 <p className="text-2xl font-bold text-white">{profile.macros.fats}g</p>
                              </div>
                           </div>

                           <div className="mt-8 space-y-4">
                              <div className="flex justify-between text-xs items-center">
                                 <span className="text-app-dim uppercase font-black tracking-widest text-[9px]">Target Objective</span>
                                 <span className="font-bold text-brand-accent uppercase text-[10px]">{profile.goal}</span>
                              </div>
                              <div className="flex justify-between text-xs items-center">
                                 <span className="text-app-dim uppercase font-black tracking-widest text-[9px]">Activity Load</span>
                                 <span className="font-bold text-white uppercase text-[10px]">{profile.activityLevel}</span>
                              </div>
                              <div className="flex justify-between text-xs items-center">
                                 <span className="text-app-dim uppercase font-black tracking-widest text-[9px]">Timeline Focus</span>
                                 <span className="font-bold text-white uppercase text-[10px]">{profile.timeline} Months</span>
                              </div>
                           </div>
                        </div>

                        <div className="bg-brand-primary/5 border border-brand-primary/10 p-6 rounded-2xl flex items-center gap-4">
                           <Bot className="w-8 h-8 text-brand-primary shrink-0" />
                           <p className="text-[11px] text-app-dim leading-relaxed">
                              Atlas AI has processed your bio-metrics. Your metabolic pathways are optimized for a 
                              <span className="text-white font-bold mx-1">{profile.dailyCalories} kcal</span> 
                              fuel load to achieve 
                              <span className="text-white font-bold mx-1">{profile.targetWeight}{profile.weightUnit}</span> 
                              by end of term.
                           </p>
                        </div>
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className={`fixed bottom-0 left-0 right-0 p-6 bg-app-bg/80 backdrop-blur-md border-t border-app-border transition-all ${step === 5 ? 'flex justify-center' : 'flex justify-between'}`}>
               <div className="max-w-xl w-full flex justify-between gap-4 mx-auto">
                  {step > 1 && step < 5 && (
                    <button 
                      onClick={prevStep}
                      className="flex-1 max-w-[120px] bg-app-card text-white py-4 rounded-xl font-bold border border-app-border transition-all hover:bg-white/5"
                    >
                      Back
                    </button>
                  )}
                  {step < 5 ? (
                    <button 
                      onClick={step === 4 ? () => {
                         // Final validation before showing results
                         const age = new Date().getFullYear() - new Date(profile.dob).getFullYear();
                         const weightInKg = profile.weightUnit === 'kg' ? profile.weight : profile.weight * 0.453592;
                         const heightInCm = profile.heightUnit === 'cm' ? profile.height : profile.height * 30.48;
                         const bmi = calculateBMI(profile.weight, profile.height, profile.weightUnit, profile.heightUnit);
                         
                         let bmr = (10 * weightInKg) + (6.25 * heightInCm) - (5 * age);
                         bmr += (profile.gender === 'Male' ? 5 : (profile.gender === 'Female' ? -161 : -78));

                         const multipliers = {
                           'Sedentary': 1.2,
                           'Light': 1.375,
                           'Moderate': 1.55,
                           'Very Active': 1.725,
                           'Athlete': 1.9
                         };

                         let tdee = bmr * multipliers[profile.activityLevel];
                         if (profile.goal === 'Lose Weight') tdee -= 500;
                         if (profile.goal === 'Gain Weight' || profile.goal === 'Build Muscle') tdee += 300;

                         const dailyCalories = Math.round(tdee);
                         const macros = {
                           protein: Math.round((dailyCalories * 0.3) / 4),
                           carbs: Math.round((dailyCalories * 0.45) / 4),
                           fats: Math.round((dailyCalories * 0.25) / 9)
                         };

                         setProfile({...profile, bmi, dailyCalories, macros});
                         nextStep();
                      } : nextStep}
                      disabled={step === 1 && (!profile.name || !profile.dob)}
                      className="flex-1 bg-brand-primary text-app-bg py-4 rounded-xl font-black uppercase text-xs tracking-widest disabled:opacity-50 shadow-xl shadow-brand-primary/20"
                    >
                      {step === 4 ? 'Generate My Plan' : 'Continue'}
                    </button>
                  ) : (
                    <button 
                      onClick={() => onComplete({...profile, isComplete: true})}
                      className="w-full bg-brand-primary text-app-bg py-5 rounded-2xl font-black uppercase text-sm tracking-[0.2em] shadow-2xl shadow-brand-primary/30 transform hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      Start My Journey
                    </button>
                  )}
               </div>
            </div>
         </div>
      </div>
   );
}

export default function App() {
  const [view, setView] = useState<'landing' | 'login' | 'onboarding' | 'app'>('landing');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (userProfile && userProfile.isComplete && view !== 'app') {
      setView('app');
    } else if (!userProfile && view === 'app') {
      setView('landing');
    }
  }, [userProfile]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetStarted = () => {
    if (userProfile?.isComplete) {
      setView('app');
    } else {
      setView('login');
    }
    window.scrollTo(0, 0);
  };
  
  const handleLogOut = () => {
    localStorage.removeItem('userProfile');
    setUserProfile(null);
    setView('landing');
    window.scrollTo(0, 0);
  };

  const saveProfile = (profile: UserProfile) => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setUserProfile(profile);
  };

  if (view === 'login') {
    return (
      <LoginScreen 
        onLogin={(profile) => {
          saveProfile(profile);
          setView(profile.isComplete ? 'app' : 'onboarding');
        }} 
        onBack={() => setView('landing')}
      />
    );
  }

  if (view === 'onboarding') {
    return (
      <OnboardingWizard 
        user={userProfile!} 
        onComplete={(finalProfile) => {
          saveProfile(finalProfile);
          setView('app');
        }} 
      />
    );
  }

  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-app-bg font-sans text-app-text scroll-smooth">
        {/* Navigation */}
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-app-bg/90 backdrop-blur-md border-b border-app-border py-3' : 'bg-transparent py-5'}`}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
                <Activity className="text-app-bg w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">Healthify<span className="text-brand-primary">You</span></span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {['Features', 'How it Works', 'Pricing', 'Testimonials'].map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="text-sm font-medium text-app-dim hover:text-brand-primary transition-colors uppercase tracking-wider">
                  {item}
                </a>
              ))}
              <button 
                onClick={handleGetStarted}
                className="bg-brand-primary text-app-bg px-6 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all transform hover:scale-105 active:scale-95"
              >
                Get Started
              </button>
            </div>

            <button className="md:hidden p-2 rounded-lg bg-app-card border border-app-border" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="absolute top-full left-0 w-full bg-app-bg border-b border-app-border overflow-hidden md:hidden"
              >
                <div className="p-6 flex flex-col gap-4">
                  {['Features', 'How it Works', 'Pricing', 'Testimonials'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-3 border-b border-app-border text-app-dim hover:text-white">
                      {item}
                    </a>
                  ))}
                  <button 
                    onClick={() => { handleGetStarted(); setIsMenuOpen(false); }}
                    className="bg-brand-primary text-app-bg w-full py-4 rounded-xl font-bold mt-2"
                  >
                    Get Started Free
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-app-bg">
          {/* Animated Background Gradients */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary rounded-full blur-[120px] opacity-10 animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-accent rounded-full blur-[120px] opacity-5"></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 bg-app-card border border-app-border px-4 py-2 rounded-full mb-8">
                <span className="w-2 h-2 bg-brand-accent rounded-full animate-ping"></span>
                <span className="text-brand-accent text-[10px] font-bold uppercase tracking-widest">New: AI Nutrition Coach 2.0</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.05] mb-8 tracking-tighter">
                Your AI-Powered <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent text-glow">Health Companion</span>
              </h1>
              <p className="text-lg md:text-xl text-app-dim max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                Optimize your fitness journey with personalized AI workouts, smart meal planning, and real-time biometric tracking. Health simplified, just for you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={handleGetStarted}
                  className="w-full sm:w-auto bg-brand-primary text-app-bg px-10 py-5 rounded-2xl font-bold text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-brand-primary/20"
                >
                  Start Your Journey <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full sm:w-auto bg-app-card border border-app-border text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/5 transition-all">
                  Watch Demo
                </button>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-app-dim w-8 h-8" />
          </div>
        </section>


        {/* Features Section */}
        <section id="features" className="py-32 bg-app-bg border-y border-app-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-xs font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Core Capabilities</h2>
              <p className="text-4xl md:text-5xl font-black text-white tracking-tight">Everything you need to thrive</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'AI Workout Planner', desc: 'Dynamically adjusted routines based on your energy levels and progress.', icon: Dumbbell, color: '#00C853' },
                { title: 'Calorie Tracker', desc: 'Scan meals with your camera for instant nutritional breakdown.', icon: Utensils, color: '#BFFF00' },
                { title: 'Smart Dashboard', desc: 'A unified view of your vital signs, sleep, and activity metrics.', icon: LayoutDashboard, color: '#3182ce' },
                { title: 'AI Coach FitBit', desc: 'Connect your wearable for deep insights into your recovery.', icon: Brain, color: '#805ad5' },
                { title: 'Progress Analytics', desc: 'Visual charts mapping your physical and mental goals.', icon: TrendingUp, color: '#e53e3e' },
                { title: 'Email Reports', desc: 'Weekly deep-dives into your habits delivered to your inbox.', icon: Mail, color: '#38b2ac' }
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-app-card p-10 rounded-[2rem] shadow-sm border border-app-border group transition-all hover:bg-app-card/80"
                >
                  <div className="w-16 h-16 rounded-2xl mb-8 flex items-center justify-center bg-white/5 transition-transform group-hover:scale-110" style={{ color: feature.color }}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white tracking-tight">{feature.title}</h3>
                  <p className="text-app-dim leading-relaxed font-light">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-32 bg-app-bg">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-24">
              <h2 className="text-xs font-black text-brand-primary uppercase tracking-[0.3em] mb-4">The Process</h2>
              <p className="text-4xl md:text-5xl font-black text-white tracking-tight">Your path to wellness</p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-[40px] left-0 w-full h-[1px] bg-app-border z-0"></div>
              
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 relative z-10">
                {[
                  { step: '01', title: 'Profile Setup', desc: 'Share your goals, physical stats, and lifestyle habits.' },
                  { step: '02', title: 'Connect Devices', desc: 'Sync your Apple Health, FitBit, or Garmin data.' },
                  { step: '03', title: 'Daily Insights', desc: 'Receive AI-curated tasks to move the needle every day.' },
                  { step: '04', title: 'See Results', desc: 'Watch your metrics improve as you stay consistent.' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-app-bg text-center group">
                    <div className="w-20 h-20 bg-app-card text-brand-accent rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-8 border-[6px] border-app-bg shadow-xl transition-transform group-hover:scale-110 ring-1 ring-app-border">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white tracking-tight">{item.title}</h3>
                    <p className="text-app-dim leading-relaxed px-4 text-sm font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 bg-app-bg border-y border-app-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-xs font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Pricing Plans</h2>
              <p className="text-4xl md:text-5xl font-black text-white tracking-tight">Flexible for every goal</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
              {[
                { name: 'Free', price: '0', features: ['Core Activity Tracking', 'Standard Workouts', 'Community Access', 'Basic Reports'] },
                { name: 'Pro', price: '19', features: ['AI Nutritionist', 'Wearable Sync', 'Priority Workouts', 'Advanced Insights', 'No Ads'], popular: true },
                { name: 'Premium', price: '49', features: ['1-on-1 AI Mentorship', 'Custom Health Plans', 'Advanced Biometric Lab', 'Group Coaching', 'VIP Support'] }
              ].map((plan, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10 }}
                  className={`bg-app-card rounded-[2rem] p-12 transition-all relative overflow-hidden flex flex-col border ${plan.popular ? 'border-brand-primary shadow-2xl scale-105 z-10' : 'border-app-border'}`}
                >
                  {plan.popular && (
                    <div className="absolute top-6 right-[-40px] bg-brand-primary text-app-bg text-[10px] font-black uppercase tracking-widest py-1.5 px-12 rotate-45">Popular</div>
                  )}
                  <div className="mb-10 text-center">
                    <h3 className="text-xs font-black text-app-dim uppercase tracking-[0.2em] mb-4">{plan.name}</h3>
                    <div className="flex items-end justify-center">
                      <span className="text-5xl font-bold tracking-tighter">${plan.price}</span>
                      <span className="text-app-dim pb-1.5 ml-1 text-sm">/mo</span>
                    </div>
                  </div>
                  <ul className="space-y-5 mb-12 flex-grow">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-app-dim text-sm">
                        <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                        <span className="font-light">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={handleGetStarted}
                    className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${plan.popular ? 'bg-brand-primary text-app-bg hover:opacity-90' : 'bg-app-bg border border-app-border text-white hover:bg-white/5'}`}
                  >
                    Get Started
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* Testimonials */}
        <section id="testimonials" className="py-32 bg-app-bg">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                { name: 'Sarah Jenkins', role: 'Marathon Runner', text: "HealthifyYou didn't just track my runs, it predicted my fatigue before I felt it. The AI Coach is like magic." },
                { name: 'Mark Wu', role: 'Data Scientist', text: "The most beautiful health app I've ever used. The data visualization makes complex biometrics easy to understand." },
                { name: 'Elena Rodriguez', role: 'Yoga Instructor', text: "The meal planning tool saved me hours every week. It actually understands nutritional balance perfectly." }
              ].map((t, idx) => (
                <div key={idx} className="bg-app-card p-10 rounded-[2rem] border border-app-border">
                  <div className="flex gap-1 mb-6 text-brand-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-lg text-app-text leading-relaxed mb-8 italic font-light">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-app-bg rounded-2xl overflow-hidden shadow-sm border border-app-border">
                      <img src={`https://picsum.photos/seed/${idx + 10}/100/100`} alt={t.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white tracking-tight">{t.name}</h4>
                      <p className="text-[10px] text-app-dim uppercase tracking-widest font-black">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-32 px-6 bg-app-bg">
          <div className="max-w-7xl mx-auto bg-app-card rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden ring-1 ring-app-border shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary opacity-5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
             
             <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-10 leading-[1.1] tracking-tighter">Ready to level up <br /> your health?</h2>
                <button 
                   onClick={handleGetStarted}
                   className="bg-brand-primary text-app-bg px-12 py-6 rounded-2xl font-bold text-xl hover:opacity-90 transition-all transform hover:scale-105 active:scale-95"
                >
                   Join 50,000+ Active Members
                </button>
                <p className="text-app-dim mt-8 text-sm font-medium">No credit card required to start.</p>
             </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-app-bg text-white pt-32 pb-12 border-t border-app-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
              <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                    <Activity className="text-app-bg w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold tracking-tight">HealthifyYou</span>
                </div>
                <p className="text-app-dim mb-8 font-light leading-relaxed">The future of personalized wellness, powered by advanced artificial intelligence and biometric data.</p>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-app-card border border-app-border flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer">
                    <Smartphone className="w-5 h-5 text-app-dim hover:text-white" />
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-app-card border border-app-border flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer">
                    <Mail className="w-5 h-5 text-app-dim hover:text-white" />
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-8 uppercase text-[10px] tracking-[0.2em] text-brand-primary">Product</h4>
                <ul className="space-y-4 text-app-dim text-sm font-light">
                  <li><a href="#" className="hover:text-brand-primary transition-colors">AI Workout Planner</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Nutrition Tracker</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Wearable Integration</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Smart Dashboard</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-8 uppercase text-[10px] tracking-[0.2em] text-brand-primary">Company</h4>
                <ul className="space-y-4 text-app-dim text-sm font-light">
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Our Mission</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Scientific Board</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Contact Support</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-8 uppercase text-[10px] tracking-[0.2em] text-brand-primary">Newsletter</h4>
                <p className="text-app-dim text-xs mb-6 leading-relaxed">Get weekly science-backed health tips delivered straight to your inbox.</p>
                <div className="flex gap-2">
                  <input type="email" placeholder="Email address" className="bg-app-card border border-app-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-primary w-full" />
                  <button className="bg-brand-primary text-app-bg p-3 rounded-xl hover:opacity-90 transition-all">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="border-t border-app-border pt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-app-dim text-[10px] uppercase tracking-widest font-black">
              <p>&copy; 2026 HealthifyYou Inc.</p>
              <div className="flex gap-8">
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // App Shell View
  return (
    <div className="flex flex-col md:flex-row h-screen bg-app-bg overflow-hidden text-app-text font-sans">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-app-bg text-white py-12 px-0 border-r border-app-border">
        <div className="flex items-center gap-3 mb-12 px-8 cursor-pointer" onClick={() => setView('landing')}>
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <Activity className="text-app-bg w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">HEALTHIFY<span className="text-brand-accent">YOU</span></span>
        </div>

        <nav className="flex-1 space-y-1">
          {[
            { name: 'Dashboard', icon: LayoutDashboard },
            { name: 'Workouts', icon: Dumbbell },
            { name: 'Meals', icon: Utensils },
            { name: 'AI Coach', icon: Bot },
            { name: 'Profile', icon: User }
          ].map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`w-full flex items-center gap-3 px-8 py-3 text-sm transition-all duration-200 group relative ${activeTab === tab.name ? 'text-brand-primary bg-brand-primary/5 border-r-[3px] border-brand-primary' : 'text-app-dim hover:text-white'}`}
            >
              <tab.icon className={`w-4 h-4 transition-colors ${activeTab === tab.name ? 'text-brand-primary' : 'group-hover:text-white'}`} />
              <span className="font-bold tracking-tight">{tab.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto px-8 pb-8 space-y-6">
          <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-app-border">
             <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-brand-primary" />
             </div>
             <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white truncate">{userProfile?.name}</p>
                <p className="text-[10px] text-app-dim uppercase font-black tracking-widest truncate">{userProfile?.authMethod} Account</p>
             </div>
          </div>
          <button 
            onClick={handleLogOut}
            className="w-full flex items-center gap-3 py-4 text-app-dim hover:text-red-400 border-t border-app-border transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-bold text-xs uppercase tracking-widest">Log Out</span>
          </button>
        </div>
      </aside>


      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto pb-32 md:pb-0 relative bg-app-bg">
        <header className="sticky top-0 z-40 bg-app-bg/80 backdrop-blur-md px-6 py-6 md:px-12 flex items-center justify-between border-b border-app-border">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              {activeTab === 'Dashboard' ? `Hello, ${userProfile?.name.split(' ')[0]}` : activeTab}
            </h1>
            <p className="text-app-dim text-[10px] uppercase tracking-[0.2em] font-black mt-1">Status: Optimum • Day 1 Streak</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex flex-col items-end mr-2">
               <span className="text-[10px] font-black uppercase tracking-widest text-[#00C853] animate-pulse">Live Tracking</span>
               <span className="font-black text-app-dim text-xs">Apple Watch connected</span>
             </div>
             <div onClick={() => setActiveTab('Profile')} className="w-10 h-10 bg-app-card rounded-xl border border-app-border p-1 cursor-pointer hover:border-brand-primary transition-all">
               <img src="https://picsum.photos/seed/user123/100/100" className="w-full h-full rounded-lg object-cover" alt="User" referrerPolicy="no-referrer" />
             </div>
          </div>
        </header>

        <section className="px-6 md:px-12 pb-12 pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {activeTab === 'Dashboard' && (
                <div className="space-y-8">
                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-app-card p-6 rounded-2xl border border-app-border flex flex-col justify-between group hover:border-brand-primary/50 transition-all">
                      <p className="text-app-dim text-[10px] font-black uppercase tracking-widest mb-4">Daily Steps</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-brand-accent">8,432</span>
                        <Activity className="w-4 h-4 text-brand-primary" />
                      </div>
                    </div>
                    
                    <div className="bg-app-card p-6 rounded-2xl border border-app-border flex flex-col justify-between group hover:border-brand-primary/50 transition-all">
                      <p className="text-app-dim text-[10px] font-black uppercase tracking-widest mb-4">Active Minutes</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-brand-accent">42m</span>
                        <Clock className="w-4 h-4 text-brand-primary" />
                      </div>
                    </div>

                    <div className="bg-app-card p-6 rounded-2xl border border-app-border flex flex-col justify-between group hover:border-brand-primary/50 transition-all">
                      <p className="text-app-dim text-[10px] font-black uppercase tracking-widest mb-4">Sleep Quality</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-brand-accent">84%</span>
                        <TrendingUp className="w-4 h-4 text-brand-primary" />
                      </div>
                    </div>

                    <div className="bg-app-card p-6 rounded-2xl border border-app-border flex flex-col justify-between group hover:border-brand-primary/50 transition-all">
                      <p className="text-app-dim text-[10px] font-black uppercase tracking-widest mb-4">Hydration</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-brand-accent text-nowrap">0.0 <span className="text-sm font-light text-app-dim">/ {userProfile?.waterGoal}L</span></span>
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-app-card rounded-[2rem] p-8 border border-app-border relative overflow-hidden">
                       <div className="flex justify-between items-center mb-8">
                         <h3 className="text-lg font-bold">AI Suggested Workout</h3>
                         <span className="bg-brand-primary text-app-bg text-[10px] font-black px-2 py-0.5 rounded uppercase">AI Powered</span>
                       </div>
                       
                       <div className="space-y-4">
                         <div className="bg-white/5 p-4 rounded-xl border-l-[3px] border-brand-primary flex justify-between items-center group cursor-pointer hover:bg-white/10 transition-all">
                           <div>
                             <h4 className="text-sm font-bold">High Intensity Interval Training</h4>
                             <p className="text-[11px] text-app-dim mt-0.5 text-nowrap">45 mins • Advanced • 420 kcal burn</p>
                           </div>
                           <ArrowRight className="w-4 h-4 text-brand-accent opacity-0 group-hover:opacity-100 transition-all" />
                         </div>

                         <div className="bg-white/5 p-4 rounded-xl border-l-[3px] border-brand-accent/50 flex justify-between items-center group cursor-pointer hover:bg-white/10 transition-all opacity-60">
                           <div>
                             <h4 className="text-sm font-bold">Evening Active Recovery Yoga</h4>
                             <p className="text-[11px] text-app-dim mt-0.5">20 mins • Beginner • 80 kcal burn</p>
                           </div>
                           <ArrowRight className="w-4 h-4 text-brand-accent opacity-0 group-hover:opacity-100 transition-all" />
                         </div>

                         <div className="border border-dashed border-app-border rounded-xl h-24 flex items-center justify-center p-6 text-center text-app-dim text-xs">
                           AI Smart Analytics: Your performance peak is at 10 AM. Scheduling next session...
                         </div>
                       </div>
                    </div>

                    <div className="bg-app-card rounded-[2rem] p-8 border border-app-border">
                       <h3 className="text-lg font-bold mb-8">Nutrition Overview</h3>
                       <div className="flex flex-col items-center gap-6">
                         <div className="w-32 h-32 rounded-full border-[10px] border-brand-accent/10 border-t-brand-accent flex items-center justify-center relative">
                            <div className="text-center">
                              <p className="text-xs font-bold leading-tight">{userProfile?.dailyCalories}</p>
                              <p className="text-[8px] text-app-dim uppercase font-black uppercase tracking-widest text-nowrap">target kcal</p>
                            </div>
                         </div>
                         <p className="text-[11px] text-app-dim text-center">{userProfile?.dailyCalories} kcal remaining for today</p>
                         
                         <div className="w-full grid grid-cols-2 gap-3">
                           <div className="bg-white/5 p-3 rounded-xl text-center">
                             <p className="text-[8px] text-app-dim font-black uppercase tracking-widest mb-1">PRO</p>
                             <p className="text-base font-bold text-nowrap">{userProfile?.macros.protein}g</p>
                           </div>
                           <div className="bg-white/5 p-3 rounded-xl text-center">
                             <p className="text-[8px] text-app-dim font-black uppercase tracking-widest mb-1">CARB</p>
                             <p className="text-base font-bold text-nowrap">{userProfile?.macros.carbs}g</p>
                           </div>
                         </div>

                         <div className="w-full border border-dashed border-app-border rounded-xl h-20 flex items-center justify-center p-4 text-center text-app-dim text-[10px]">
                           AI Meal Plan: Grilled Salmon + Asparagus suggested for Dinner
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Workouts' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-8">
                    <div className="border border-dashed border-app-border rounded-[2rem] p-32 flex flex-col items-center justify-center text-center bg-app-card/40">
                       <Dumbbell className="w-16 h-16 text-app-dim mb-6 animate-pulse" />
                       <h3 className="text-2xl font-black text-app-dim uppercase tracking-widest">AI Suggested Workout</h3>
                       <p className="text-app-dim mt-2 text-sm font-light">Personalized routine starting in 3 hours...</p>
                    </div>
                    <div className="border border-dashed border-app-border rounded-[2rem] p-32 flex flex-col items-center justify-center text-center bg-app-card/40">
                       <Activity className="w-16 h-16 text-app-dim mb-6" />
                       <h3 className="text-2xl font-black text-app-dim uppercase tracking-widest">Exercise Library</h3>
                       <p className="text-app-dim mt-2 text-sm font-light">500+ curated exercises with video guides</p>
                    </div>
                  </div>
                  <div className="border border-dashed border-app-border rounded-[2rem] p-12 flex flex-col items-center justify-center text-center bg-app-card/40">
                     <Clock className="w-12 h-12 text-app-dim mb-6" />
                     <h3 className="text-xl font-black text-app-dim mb-6 uppercase tracking-widest">Workout History</h3>
                     <div className="w-full space-y-4">
                        {[1, 2, 3, 4, 5].map(i => (
                          <div key={i} className="h-6 bg-app-card rounded-lg w-full border border-app-border"></div>
                        ))}
                     </div>
                  </div>
                </div>
              )}

              {activeTab === 'Meals' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 border border-dashed border-app-border rounded-[3rem] p-32 flex flex-col items-center justify-center text-center bg-app-card/40">
                       <div className="w-24 h-24 bg-app-card rounded-[2.5rem] border border-app-border flex items-center justify-center mb-8">
                          <Utensils className="w-10 h-10 text-app-dim" />
                       </div>
                       <h3 className="text-3xl font-black text-app-dim mb-4 uppercase tracking-widest">AI Nutrition Scanner</h3>
                       <p className="text-app-dim max-w-sm font-light">Tap here to upload or capture a photo of your meal. Atlas AI will handle the macro breakdown.</p>
                       <button className="mt-8 bg-app-card border border-app-border text-white px-10 py-4 rounded-xl font-bold hover:bg-white/5 transition-colors uppercase text-[10px] tracking-[0.2em]">Open Camera</button>
                    </div>
                    <div className="bg-app-card rounded-[3rem] p-10 text-white border border-app-border">
                       <h3 className="text-xl font-bold mb-8 underline underline-offset-8 decoration-brand-accent uppercase tracking-widest">Daily Macros</h3>
                       <div className="space-y-10">
                          <div>
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3">
                               <span className="text-app-dim">Protein</span>
                               <span className="text-brand-primary">0g / {userProfile?.macros.protein}g</span>
                            </div>
                            <div className="h-2 bg-app-bg rounded-full overflow-hidden border border-app-border">
                               <div className="h-full bg-brand-primary w-[0%] shadow-[0_0_10px_rgba(0,200,83,0.3)]"></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3">
                               <span className="text-app-dim">Carbs</span>
                               <span className="text-brand-accent">0g / {userProfile?.macros.carbs}g</span>
                            </div>
                            <div className="h-2 bg-app-bg rounded-full overflow-hidden border border-app-border">
                               <div className="h-full bg-brand-accent w-[0%]"></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3">
                               <span className="text-app-dim">Fats</span>
                               <span className="text-purple-400">0g / {userProfile?.macros.fats}g</span>
                            </div>
                            <div className="h-2 bg-app-bg rounded-full overflow-hidden border border-app-border">
                               <div className="h-full bg-purple-500 w-[0%]"></div>
                            </div>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'AI Coach' && (
                <div className="max-w-5xl mx-auto h-[700px] bg-app-card rounded-[3rem] border border-app-border flex flex-col overflow-hidden">
                  <div className="p-8 border-b border-app-border flex items-center justify-between bg-app-bg text-white">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-brand-primary rounded-3xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
                        <Bot className="text-app-bg w-8 h-8" />
                      </div>
                      <div>
                        <h4 className="text-2xl font-black tracking-tight uppercase">Atlas AI Coach</h4>
                        <div className="flex items-center gap-2">
                           <span className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></span>
                           <span className="text-[10px] text-app-dim font-black uppercase tracking-widest">Active Listening...</span>
                        </div>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                       {['Sleep', 'HRV', 'Activity'].map(tag => (
                         <span key={tag} className="px-3 py-1 bg-app-card rounded-lg text-[10px] uppercase font-black tracking-widest border border-app-border text-app-dim">{tag} Sync</span>
                       ))}
                    </div>
                  </div>
                  
                  <div className="flex-1 p-10 overflow-y-auto space-y-8 flex flex-col custom-scrollbar bg-app-bg/50">
                    <div className="flex gap-4 max-w-[85%]">
                       <div className="w-10 h-10 rounded-xl bg-app-card border border-app-border flex items-center justify-center shrink-0">
                          <Bot className="w-5 h-5 text-brand-primary" />
                       </div>
                       <div className="bg-app-card text-app-text p-8 rounded-[2rem] rounded-tl-none font-medium leading-relaxed border border-app-border">
                          Good morning, Alex! Based on your 7h 42m of sleep and resting heart rate of 68 BPM, I've noticed your autonomic system is primed for high intensity today. 
                          <br /><br />
                          I've adjusted your strength training to focus on lower body power. Ready to push your deadlift PR?
                       </div>
                    </div>

                    <div className="self-end max-w-[85%] flex gap-4 flex-row-reverse">
                       <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center shrink-0 shadow-lg shadow-brand-primary/20">
                          <User className="w-5 h-5 text-app-bg" />
                       </div>
                       <div className="bg-brand-primary text-app-bg p-8 rounded-[2rem] rounded-tr-none font-bold leading-relaxed shadow-sm">
                          Sounds like a plan, Atlas! I feel great today. Let's do the adjusted routine.
                       </div>
                    </div>

                    <div className="flex gap-4 max-w-[85%]">
                       <div className="w-10 h-10 rounded-xl bg-app-card border border-app-border flex items-center justify-center shrink-0">
                          <Bot className="w-5 h-5 text-brand-primary" />
                       </div>
                       <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-app-card text-app-text p-8 rounded-[2rem] rounded-tl-none font-medium leading-relaxed border border-app-border">
                          Excellent. I've sent the workout plan to your watch. Your warm-up starts with dynamic mobility drills. 
                          <br /><br />
                          I've also mapped out your meals to ensure you have 40g of protein within 30 minutes of finishing. Go get it!
                       </motion.div>
                    </div>
                  </div>

                  <div className="p-10 border-t border-app-border bg-app-bg">
                     <div className="flex gap-4 max-w-4xl mx-auto bg-app-card p-2 rounded-2xl border border-app-border">
                        <input type="text" placeholder="Tell Atlas how you feel or ask for advice..." className="flex-1 bg-transparent px-8 focus:outline-none font-bold text-sm text-white" />
                        <button className="bg-brand-primary text-app-bg w-14 h-14 rounded-xl flex items-center justify-center hover:opacity-90 transition-all transform hover:scale-105 active:scale-95">
                           <ArrowRight className="w-6 h-6" />
                        </button>
                     </div>
                  </div>
                </div>
              )}

              {activeTab === 'Profile' && (
                <div className="max-w-3xl mx-auto">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-app-card p-12 rounded-[3rem] border border-app-border text-center relative overflow-hidden group shadow-2xl"
                  >
                     <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[60px]"></div>
                     
                     <div className="relative z-10">
                        <div className="w-40 h-40 bg-app-bg rounded-full mx-auto mb-10 p-1 border-2 border-brand-accent/20">
                           <div className="w-full h-full rounded-full bg-brand-accent p-1 overflow-hidden">
                             <img src="https://picsum.photos/seed/user123/400/400" className="w-full h-full rounded-full object-cover" alt="Profile Avatar" referrerPolicy="no-referrer" />
                           </div>
                        </div>
                        <h3 className="text-4xl font-black mb-3 text-white tracking-tight uppercase">{userProfile?.name}</h3>
                        <div className="flex items-center justify-center gap-2 mb-10">
                           <span className="px-4 py-1.5 bg-brand-primary/10 text-brand-primary rounded-lg text-[10px] font-black uppercase tracking-widest border border-brand-primary/20">{userProfile?.authMethod} Account</span>
                           <span className="px-4 py-1.5 bg-brand-accent/10 text-brand-accent rounded-lg text-[10px] font-black uppercase tracking-widest border border-brand-accent/20">Elite Tier</span>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                           <div className="bg-app-bg p-8 rounded-2xl border border-app-border">
                              <p className="text-[10px] font-black text-app-dim uppercase tracking-[0.2em] mb-2">Height</p>
                              <p className="text-3xl font-bold tracking-tight text-white">{userProfile?.height}<span className="text-sm font-light ml-1 text-app-dim">{userProfile?.heightUnit}</span></p>
                           </div>
                           <div className="bg-app-bg p-8 rounded-2xl border border-app-border">
                              <p className="text-[10px] font-black text-app-dim uppercase tracking-[0.2em] mb-2">Weight</p>
                              <p className="text-3xl font-bold tracking-tight text-white">{userProfile?.weight}<span className="text-sm font-light ml-1 text-app-dim">{userProfile?.weightUnit}</span></p>
                           </div>
                           <div className="bg-brand-accent/5 p-8 rounded-2xl border border-brand-accent/20">
                              <p className="text-[10px] font-black text-brand-accent uppercase tracking-[0.2em] mb-2">Current BMI</p>
                              <p className="text-3xl font-bold tracking-tight text-brand-accent">{userProfile?.bmi}</p>
                           </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                           <button className="flex-1 py-4 rounded-xl bg-brand-primary text-app-bg font-black uppercase text-xs tracking-widest hover:opacity-90 transition-all">Edit Health Profile</button>
                           <button onClick={handleLogOut} className="flex-1 py-4 rounded-xl bg-app-bg text-red-400 font-bold border border-app-border hover:bg-red-400/10 transition-all flex items-center justify-center gap-3">
                             <LogOut className="w-5 h-5" /> Log Out
                           </button>
                        </div>

                        <p className="mt-10 text-app-dim text-[10px] font-black uppercase tracking-[0.2em]">Member since April 2026 • Method: {userProfile?.authMethod}</p>
                     </div>
                  </motion.div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      {/* Mobile Nav Bar */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-20 bg-app-card/95 backdrop-blur-xl rounded-[2rem] flex items-center justify-around px-4 z-50 shadow-3xl border border-app-border">
        {[
          { name: 'Dashboard', icon: LayoutDashboard },
          { name: 'Workouts', icon: Dumbbell },
          { name: 'Meals', icon: Utensils },
          { name: 'AI Coach', icon: Bot },
          { name: 'Profile', icon: User }
        ].map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 w-12 h-12 rounded-2xl ${activeTab === tab.name ? 'text-brand-primary' : 'text-app-dim'}`}
          >
            <tab.icon className={`w-5 h-5 transition-transform ${activeTab === tab.name ? 'scale-110' : ''}`} />
            {activeTab === tab.name && (
              <motion.div layoutId="mobile-indicator" className="w-[3px] h-[3px] bg-brand-primary rounded-full mt-1"></motion.div>
            )}
          </button>
        ))}
      </nav>
      
      {activeTab === 'AI Coach' && (
         <div className="md:hidden fixed bottom-32 right-6 animate-bounce">
            <div className="bg-brand-primary text-app-bg p-4 rounded-full shadow-2xl">
               <Bot className="w-8 h-8" />
            </div>
         </div>
      )}
    </div>
  );
}

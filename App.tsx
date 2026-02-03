import React, { useState } from 'react';
import { RegistrationStep, AppState, Language } from './types';
import { Layout } from './components/Layout';
import { Step1Customer } from './components/Step1Customer';
import { Step2VehicleInfo } from './components/Step2VehicleInfo';
import { Step3Photos } from './components/Step3Photos';
import { Step4AIPhotos } from './components/Step4AIPhotos';
import { Step5FreePhotos } from './components/Step5FreePhotos';
import { Login } from './components/Login';
import { translations } from './translations';

const initialState: AppState = {
  currentStep: RegistrationStep.TOP,
  customer: { id: '', name: '', phone: '', lineId: '' },
  vehicleDoc: {
    regNumber: '', firstRegDate: '', issueDate: '', expiryDate: '',
    vehicleType: '', usage: '', businessType: '', bodyShape: '',
    make: '', model: '', chassisNumber: '', engineType: '',
    fuelType: '', displacement: '', mileage: '0', color: '',
    grade: '', remarks: ''
  },
  photos: {
    freePhotos: [],
    skippedAiPhotos: []
  },
  lang: 'ja'
};

const MOCK_IN_PROGRESS = [
  { id: 'CID-1002', name: '佐藤 花子', step: RegistrationStep.VEHICLE_DOC, phone: '080-1111-2222' },
  { id: 'CID-1005', name: '田中 健一', step: RegistrationStep.PHOTOS_MANDATORY, phone: '090-3333-4444' },
];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(initialState);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showContinueList, setShowContinueList] = useState(false);
  const [auth, setAuth] = useState({ storeId: '', userId: '' });

  const t = translations[state.lang];

  const handleLogin = (storeId: string, userId: string) => {
    setAuth({ storeId, userId });
    setIsLoggedIn(true);
  };

  const handleNext = () => {
    setState(prev => ({
      ...prev,
      currentStep: prev.currentStep + 1
    }));
  };

  const handleBack = () => {
    setState(prev => ({
      ...prev,
      currentStep: prev.currentStep - 1
    }));
  };

  const toggleLang = () => {
    setState(prev => ({ ...prev, lang: prev.lang === 'ja' ? 'en' : 'ja' }));
  };

  const handleSaveAndExit = () => {
    alert(state.lang === 'ja' ? "一時保存しました。アプリを終了してTopに戻ります。" : "Temporary save complete. Returning to Top.");
    setState(initialState);
    setShowContinueList(false);
  };

  const handleSaveAndComplete = () => {
    // 完了画面へ遷移
    setState(prev => ({
      ...prev,
      currentStep: RegistrationStep.COMPLETE
    }));
  };

  const startContinue = (item: typeof MOCK_IN_PROGRESS[0]) => {
    setState({
      ...initialState,
      lang: state.lang,
      currentStep: item.step,
      customer: { ...initialState.customer, id: item.id, name: item.name, phone: item.phone }
    });
    setShowContinueList(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} lang={state.lang} onToggleLang={toggleLang} />;
  }

  // 完了画面
  if (state.currentStep === RegistrationStep.COMPLETE) {
    return (
      <div className="min-h-screen bg-[#0B0E1E] flex flex-col items-center justify-center p-8 text-center">
        <div className="bg-green-500 p-6 rounded-[40px] inline-block mb-6 shadow-2xl animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-black text-white italic uppercase mb-2">REGISTRATION COMPLETE</h1>
        <p className="text-gray-400 text-sm font-bold leading-relaxed mb-12">
          {state.lang === 'ja' ? '車両登録の初期ステップが完了しました。以降の作業はウェブ版から継続可能です。' : 'Initial registration complete. You can continue from the web version.'}
        </p>
        <button 
          onClick={() => setState(initialState)}
          className="w-full max-w-xs bg-white text-[#0B0E1E] font-black py-5 rounded-[32px] shadow-2xl active:scale-95 transition-all"
        >
          TOPに戻る
        </button>
      </div>
    );
  }

  if (state.currentStep === RegistrationStep.TOP) {
    return (
      <div className="min-h-screen bg-[#0B0E1E] flex flex-col items-center justify-center p-8 text-center overflow-y-auto">
        <div className="mb-12">
          <div className="bg-[#E12B2B] p-6 rounded-[40px] inline-block mb-6 shadow-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <h1 className="text-3xl font-black text-white tracking-[0.1em] uppercase">
            ASSIST FORWARD
          </h1>
          <p className="text-white text-xl font-bold mt-1 tracking-tight">
            AI車両登録アプリ
          </p>
          <p className="text-gray-400 font-bold mt-4 tracking-[0.2em] text-[10px] uppercase">
            {auth.storeId}
          </p>
        </div>
        
        {!showContinueList ? (
          <div className="w-full max-w-sm space-y-4">
            <button 
              onClick={handleNext}
              className="w-full bg-white text-[#0B0E1E] font-black py-6 rounded-[32px] shadow-2xl active:scale-95 transition-all text-lg flex items-center justify-center space-x-3 group"
            >
              <span>{t.aiStart}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#E12B2B] group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            <button 
              onClick={() => setShowContinueList(true)}
              className="w-full bg-[#1A1E33] text-white/80 font-bold py-5 rounded-[32px] border border-gray-800 active:scale-95 transition-all text-sm flex items-center justify-center space-x-3"
            >
              <span>{t.continueStart}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="w-full max-w-sm space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white text-xs font-black uppercase italic tracking-widest text-left">{t.selectInProgress}</h3>
              <button onClick={() => setShowContinueList(false)} className="text-[#E12B2B] text-[10px] font-black uppercase">{t.back}</button>
            </div>
            <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {MOCK_IN_PROGRESS.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => startContinue(item)}
                  className="w-full bg-[#1A1E33] p-4 rounded-2xl border border-gray-800 text-left hover:border-gray-600 transition-colors flex items-center justify-between group"
                >
                  <div>
                    <div className="text-[10px] text-gray-500 font-bold mb-1">{item.id}</div>
                    <div className="text-white font-bold">{item.name} {state.lang === 'ja' ? '様' : ''}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[8px] bg-[#E12B2B]/20 text-[#E12B2B] px-2 py-1 rounded-full font-black uppercase tracking-tighter">
                      {t.step} {item.step}
                    </span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const isMandatoryStepComplete = () => {
    const p = state.photos;
    return !!(p.frontRightDiag && p.rearRightDiag && p.rearLeftDiag && p.frontLeftDiag && p.driverSeat && p.controlPanel);
  };

  const isAiStepComplete = () => {
    const p = state.photos;
    const aiKeys = [
      'bonnetHingeBolt', 'lfFenderBolt', 'rfFenderBolt', 'raPillarSpot', 
      'rbPillarSpot', 'rbPillarUpperSpot', 'rfDoorHingeBodyBolt', 'rrDoorHingeCenterBolt', 
      'rearQuarterSpot', 'rearDoorUpperHingeBolt', 'backPanel', 'lrDoorHingeCenterBolt', 
      'lfDoorHingeBodyBolt', 'lbPillarSpot', 'lbPillarUpperSpot', 'laPillarSpot'
    ];
    return aiKeys.every(key => !!(p as any)[key] || p.skippedAiPhotos.includes(key));
  };

  return (
    <Layout 
      currentStep={state.currentStep}
      lang={state.lang}
      onBack={handleBack}
      onNext={state.currentStep === RegistrationStep.PHOTOS_FREE ? handleSaveAndComplete : handleNext}
      onSave={
        (state.currentStep >= RegistrationStep.PHOTOS_MANDATORY && state.currentStep <= RegistrationStep.PHOTOS_FREE) ? handleSaveAndExit : undefined
      }
      saveLabel={
        state.currentStep === RegistrationStep.PHOTOS_FREE ? t.saveAndComplete : t.saveAndExit
      }
      nextDisabled={
        (state.currentStep === RegistrationStep.PHOTOS_MANDATORY && !isMandatoryStepComplete()) ||
        (state.currentStep === RegistrationStep.PHOTOS_AI && !isAiStepComplete())
      }
      nextLabel="NEXT STEP"
    >
      {state.currentStep === RegistrationStep.CUSTOMER && (
        <Step1Customer 
          data={state.customer} 
          lang={state.lang}
          onChange={(customer) => setState(prev => ({ ...prev, customer }))} 
        />
      )}
      {state.currentStep === RegistrationStep.VEHICLE_DOC && (
        <Step2VehicleInfo 
          data={state.vehicleDoc} 
          lang={state.lang}
          onChange={(vehicleDoc) => setState(prev => ({ ...prev, vehicleDoc }))} 
        />
      )}
      {state.currentStep === RegistrationStep.PHOTOS_MANDATORY && (
        <Step3Photos 
          photos={state.photos} 
          lang={state.lang}
          onChange={(photos) => setState(prev => ({ ...prev, photos }))} 
        />
      )}
      {state.currentStep === RegistrationStep.PHOTOS_AI && (
        <Step4AIPhotos 
          photos={state.photos} 
          lang={state.lang}
          onChange={(photos) => setState(prev => ({ ...prev, photos }))} 
        />
      )}
      {state.currentStep === RegistrationStep.PHOTOS_FREE && (
        <Step5FreePhotos 
          photos={state.photos} 
          lang={state.lang}
          onChange={(photos) => setState(prev => ({ ...prev, photos }))} 
        />
      )}
    </Layout>
  );
};

export default App;
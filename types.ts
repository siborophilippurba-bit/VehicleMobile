
export type Language = 'ja' | 'en';

export enum RegistrationStep {
  TOP = 0,
  CUSTOMER = 1,
  VEHICLE_DOC = 2,
  PHOTOS_MANDATORY = 3,
  PHOTOS_AI = 4,
  PHOTOS_FREE = 5,
  COMPLETE = 6
}

export interface CustomerInfo {
  id: string;
  name: string;
  phone: string;
  lineId: string;
}

export interface VehicleDocInfo {
  regNumber: string;
  firstRegDate: string;
  issueDate: string;
  expiryDate: string;
  vehicleType: string;
  usage: string;
  businessType: string;
  bodyShape: string;
  make: string;
  model: string;
  chassisNumber: string;
  engineType: string;
  fuelType: string;
  displacement: string;
  mileage: string;
  color: string;
  grade: string;
  remarks: string;
}

export interface VehiclePhotos {
  // 必須 6枚
  frontRightDiag?: string;
  rearRightDiag?: string;
  rearLeftDiag?: string;
  frontLeftDiag?: string;
  driverSeat?: string;
  controlPanel?: string;

  // AIモード 16枚
  bonnetHingeBolt?: string;
  lfFenderBolt?: string;
  rfFenderBolt?: string;
  raPillarSpot?: string;
  rbPillarSpot?: string;
  rbPillarUpperSpot?: string;
  rfDoorHingeBodyBolt?: string;
  rrDoorHingeCenterBolt?: string;
  rearQuarterSpot?: string;
  rearDoorUpperHingeBolt?: string;
  backPanel?: string;
  lrDoorHingeCenterBolt?: string;
  lfDoorHingeBodyBolt?: string;
  lbPillarSpot?: string;
  lbPillarUpperSpot?: string;
  laPillarSpot?: string;

  // 自由追加
  freePhotos: string[];
  
  // スキップフラグ
  skippedAiPhotos: string[];
}

export interface AppState {
  currentStep: RegistrationStep;
  customer: CustomerInfo;
  vehicleDoc: VehicleDocInfo;
  photos: VehiclePhotos;
  lang: Language;
}

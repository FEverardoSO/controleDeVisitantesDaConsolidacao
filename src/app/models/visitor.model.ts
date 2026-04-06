export interface Visitor {
  id?: string;
  referredBy: string;
  participatesCellGroup: boolean;
  cellLeaderName?: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  dateOfBirth: string;
  maritalStatus: string;
  prayerRequest: string;
  registeredAt?: Date;
  registeredBy?: string;
}

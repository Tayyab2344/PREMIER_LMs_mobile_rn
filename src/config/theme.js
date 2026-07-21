export const Colors = {
  primaryGreen: '#0F5132',
  primaryDark: '#0A3622',
  secondaryGold: '#C59B27',
  accentYellow: '#FFC107',
  bgLight: '#F8F9FA',
  bgCard: '#FFFFFF',
  textPrimary: '#212529',
  textSecondary: '#6C757D',
  borderLight: '#E9ECEF',
  statusLive: '#DC3545',
  statusScheduled: '#0D6EFD',
  statusCompleted: '#198754',
  shadowColor: '#000000',
};

export const Shadows = {
  card: {
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  button: {
    shadowColor: Colors.primaryGreen,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
};

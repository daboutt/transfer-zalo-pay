export const mockBankData = [
  {
    bankName: 'VCB',
    accountNumber: '123456',
    accountName: 'RATATOU GIA BAO',
  },
];
export const queryAccountName = (bankName, accountNumber) => {
  if (!bankName || !accountNumber) return null;

  const normalizedBankName = bankName.toLowerCase().trim();
  const normalizedAccountNumber = accountNumber.trim();

  const account = mockBankData.find(
    (data) =>
      data.bankName.toLowerCase().includes(normalizedBankName) &&
      data.accountNumber === normalizedAccountNumber
  );
  return account ? account.accountName : null;
};

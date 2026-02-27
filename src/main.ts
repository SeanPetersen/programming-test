import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// ==================== Q2 DATA ====================
const tree: Record<string, string[]> = {
  Joe: ['Harry'],
  Harry: ['Chang', 'Mary'],
  Mary: ['Alfonse'],
  Chang: [],
  Alfonse: [],
};

function findChildren(
  name: string,
  inTree: Record<string, string[]>,
  result: string[] = []
): string[] {
  if (!(name in inTree)) return result;
  for (const child of inTree[name]) {
    result.push(child);
    findChildren(child, inTree, result);
  }
  return result;
}

// ==================== Q3 DATA ====================
interface Consultation {
  patient: string;
  date: string;
  duration: number;
  diagnoseCost: number;
}

const consultations: Consultation[] = [
  {
    patient: 'Alice Marsh',
    date: '2024-01-05',
    duration: 15,
    diagnoseCost: 150,
  },
  {
    patient: 'Alice Marsh',
    date: '2024-01-19',
    duration: 45,
    diagnoseCost: 530,
  },
  {
    patient: 'Alice Marsh',
    date: '2024-02-03',
    duration: 30,
    diagnoseCost: 200,
  },
  {
    patient: 'Alice Marsh',
    date: '2024-02-17',
    duration: 15,
    diagnoseCost: 100,
  },
  { patient: 'Ben Nkosi', date: '2024-01-08', duration: 30, diagnoseCost: 900 },
  { patient: 'Ben Nkosi', date: '2024-01-22', duration: 15, diagnoseCost: 250 },
  { patient: 'Ben Nkosi', date: '2024-02-10', duration: 45, diagnoseCost: 400 },
  { patient: 'Ben Nkosi', date: '2024-02-24', duration: 30, diagnoseCost: 300 },
  {
    patient: 'Carol Patel',
    date: '2024-01-11',
    duration: 60,
    diagnoseCost: 300,
  },
  {
    patient: 'Carol Patel',
    date: '2024-01-25',
    duration: 30,
    diagnoseCost: 520,
  },
  {
    patient: 'Carol Patel',
    date: '2024-02-07',
    duration: 15,
    diagnoseCost: 150,
  },
  {
    patient: 'Carol Patel',
    date: '2024-02-21',
    duration: 60,
    diagnoseCost: 600,
  },
];

// ==================== Q4 DATA ====================
interface Transaction {
  Transaction_ID: string;
  Date: string;
  Customer_ID: number;
  Account_Type: string;
  Transaction_Type: string;
  Amount: number;
  Currency: string;
  Status: string;
}

const transactions: Transaction[] = [
  {
    Transaction_ID: 'TXN10000',
    Date: '2024-03-27',
    Customer_ID: 1916,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 1341.36,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10001',
    Date: '2024-12-22',
    Customer_ID: 4752,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 3939.0,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10002',
    Date: '2025-02-05',
    Customer_ID: 1525,
    Account_Type: 'Savings',
    Transaction_Type: 'Payment',
    Amount: 549.4,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10003',
    Date: '2024-09-30',
    Customer_ID: 6168,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 4362.11,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10004',
    Date: '2024-10-15',
    Customer_ID: 7572,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 4294.38,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10005',
    Date: '2024-10-26',
    Customer_ID: 5386,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 1119.94,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10006',
    Date: '2024-12-08',
    Customer_ID: 2084,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 4084.77,
    Currency: 'USD',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10007',
    Date: '2024-12-27',
    Customer_ID: 4456,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 2306.91,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10008',
    Date: '2024-03-08',
    Customer_ID: 6155,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 1532.9,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10009',
    Date: '2024-05-14',
    Customer_ID: 4483,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 3978.77,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10010',
    Date: '2025-01-04',
    Customer_ID: 9179,
    Account_Type: 'Checking',
    Transaction_Type: 'Payment',
    Amount: 1145.7,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10011',
    Date: '2024-04-21',
    Customer_ID: 7482,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 128.09,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10012',
    Date: '2024-07-16',
    Customer_ID: 8517,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 973.72,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10013',
    Date: '2025-02-01',
    Customer_ID: 3340,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 1648.03,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10014',
    Date: '2025-02-02',
    Customer_ID: 5339,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 4323.12,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10015',
    Date: '2025-01-01',
    Customer_ID: 3287,
    Account_Type: 'Business',
    Transaction_Type: 'Payment',
    Amount: 4834.78,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10016',
    Date: '2024-10-29',
    Customer_ID: 5040,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 1402.83,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10017',
    Date: '2024-10-21',
    Customer_ID: 9830,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 3210.99,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10018',
    Date: '2024-06-04',
    Customer_ID: 5304,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 2004.4,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10019',
    Date: '2024-04-15',
    Customer_ID: 8019,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 4905.94,
    Currency: 'GBP',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10020',
    Date: '2025-02-04',
    Customer_ID: 7543,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 2685.72,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10021',
    Date: '2024-05-06',
    Customer_ID: 6930,
    Account_Type: 'Business',
    Transaction_Type: 'Transfer',
    Amount: 4696.79,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10022',
    Date: '2024-11-08',
    Customer_ID: 4593,
    Account_Type: 'Business',
    Transaction_Type: 'Payment',
    Amount: 585.56,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10023',
    Date: '2024-03-22',
    Customer_ID: 3266,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 4852.3,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10024',
    Date: '2024-02-24',
    Customer_ID: 9348,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 901.05,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10025',
    Date: '2024-05-14',
    Customer_ID: 9085,
    Account_Type: 'Checking',
    Transaction_Type: 'Payment',
    Amount: 4813.05,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10026',
    Date: '2024-07-18',
    Customer_ID: 2489,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 1334.68,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10027',
    Date: '2024-10-28',
    Customer_ID: 1771,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 550.93,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10028',
    Date: '2024-07-03',
    Customer_ID: 2796,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 2178.47,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10029',
    Date: '2024-04-22',
    Customer_ID: 3504,
    Account_Type: 'Savings',
    Transaction_Type: 'Payment',
    Amount: 3645.44,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10030',
    Date: '2024-09-28',
    Customer_ID: 3621,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 1575.25,
    Currency: 'USD',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10031',
    Date: '2025-02-14',
    Customer_ID: 7916,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 3034.98,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10032',
    Date: '2024-11-28',
    Customer_ID: 2040,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 2562.0,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10033',
    Date: '2024-02-26',
    Customer_ID: 7304,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 1932.13,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10034',
    Date: '2024-07-16',
    Customer_ID: 7252,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 2887.17,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10035',
    Date: '2024-08-27',
    Customer_ID: 8668,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 1281.07,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10036',
    Date: '2024-09-28',
    Customer_ID: 9669,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 3546.84,
    Currency: 'EUR',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10037',
    Date: '2024-11-30',
    Customer_ID: 5119,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 18.44,
    Currency: 'USD',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10038',
    Date: '2024-10-30',
    Customer_ID: 1188,
    Account_Type: 'Business',
    Transaction_Type: 'Transfer',
    Amount: 4628.62,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10039',
    Date: '2024-08-29',
    Customer_ID: 2876,
    Account_Type: 'Business',
    Transaction_Type: 'Transfer',
    Amount: 2696.88,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10040',
    Date: '2024-12-27',
    Customer_ID: 9797,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 3599.96,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10041',
    Date: '2025-01-01',
    Customer_ID: 5371,
    Account_Type: 'Savings',
    Transaction_Type: 'Payment',
    Amount: 3712.33,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10042',
    Date: '2024-08-07',
    Customer_ID: 6573,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 3356.44,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10043',
    Date: '2024-12-30',
    Customer_ID: 2827,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 1827.47,
    Currency: 'USD',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10044',
    Date: '2024-08-18',
    Customer_ID: 5808,
    Account_Type: 'Business',
    Transaction_Type: 'Transfer',
    Amount: 359.17,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10045',
    Date: '2024-08-25',
    Customer_ID: 8123,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 3324.55,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10046',
    Date: '2024-04-14',
    Customer_ID: 3591,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 1657.7,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10047',
    Date: '2024-10-05',
    Customer_ID: 8433,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 1576.44,
    Currency: 'USD',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10048',
    Date: '2025-01-26',
    Customer_ID: 1053,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 4241.6,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10049',
    Date: '2024-06-27',
    Customer_ID: 5315,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 3601.57,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10050',
    Date: '2024-05-19',
    Customer_ID: 9201,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 1508.61,
    Currency: 'USD',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10051',
    Date: '2024-12-16',
    Customer_ID: 3927,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 1553.33,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10052',
    Date: '2024-08-08',
    Customer_ID: 9317,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 2047.88,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10053',
    Date: '2025-01-08',
    Customer_ID: 2743,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 2017.98,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10054',
    Date: '2024-05-11',
    Customer_ID: 5889,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 1485.32,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10055',
    Date: '2024-09-20',
    Customer_ID: 9317,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 645.17,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10056',
    Date: '2024-04-02',
    Customer_ID: 4258,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 2108.03,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10057',
    Date: '2024-04-07',
    Customer_ID: 3504,
    Account_Type: 'Savings',
    Transaction_Type: 'Payment',
    Amount: 4702.41,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10058',
    Date: '2024-08-16',
    Customer_ID: 7126,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 3389.82,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10059',
    Date: '2024-04-28',
    Customer_ID: 3646,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 4515.0,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10060',
    Date: '2024-11-11',
    Customer_ID: 9837,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 3081.42,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10061',
    Date: '2024-02-23',
    Customer_ID: 9689,
    Account_Type: 'Savings',
    Transaction_Type: 'Payment',
    Amount: 1511.74,
    Currency: 'USD',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10062',
    Date: '2025-01-13',
    Customer_ID: 1009,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 2744.21,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10063',
    Date: '2025-01-25',
    Customer_ID: 6310,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 12.03,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10064',
    Date: '2024-03-16',
    Customer_ID: 9005,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 1441.7,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10065',
    Date: '2024-10-24',
    Customer_ID: 1319,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 2155.14,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10066',
    Date: '2024-09-22',
    Customer_ID: 2832,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 2904.12,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10067',
    Date: '2025-01-08',
    Customer_ID: 6947,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 3276.98,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10068',
    Date: '2024-10-21',
    Customer_ID: 6038,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 2330.29,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10069',
    Date: '2024-12-28',
    Customer_ID: 4923,
    Account_Type: 'Checking',
    Transaction_Type: 'Payment',
    Amount: 2216.38,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10070',
    Date: '2024-08-07',
    Customer_ID: 1949,
    Account_Type: 'Checking',
    Transaction_Type: 'Payment',
    Amount: 1076.37,
    Currency: 'USD',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10071',
    Date: '2024-09-28',
    Customer_ID: 4946,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 2371.2,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10072',
    Date: '2024-06-30',
    Customer_ID: 2290,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 4506.89,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10073',
    Date: '2024-03-29',
    Customer_ID: 2403,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 3982.16,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10074',
    Date: '2024-08-15',
    Customer_ID: 8962,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 856.76,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10075',
    Date: '2024-11-26',
    Customer_ID: 2133,
    Account_Type: 'Savings',
    Transaction_Type: 'Deposit',
    Amount: 433.13,
    Currency: 'EUR',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10076',
    Date: '2024-08-12',
    Customer_ID: 9727,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 2582.11,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10077',
    Date: '2024-08-20',
    Customer_ID: 3060,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 3168.37,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10078',
    Date: '2024-11-02',
    Customer_ID: 3103,
    Account_Type: 'Checking',
    Transaction_Type: 'Payment',
    Amount: 1682.59,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10079',
    Date: '2024-03-11',
    Customer_ID: 8787,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 4093.93,
    Currency: 'GBP',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10080',
    Date: '2024-10-04',
    Customer_ID: 3705,
    Account_Type: 'Checking',
    Transaction_Type: 'Deposit',
    Amount: 3758.18,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10081',
    Date: '2024-02-24',
    Customer_ID: 5342,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 3367.25,
    Currency: 'JPY',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10082',
    Date: '2024-03-05',
    Customer_ID: 9645,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 1130.96,
    Currency: 'GBP',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10083',
    Date: '2024-03-23',
    Customer_ID: 7932,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 1003.66,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10084',
    Date: '2025-01-12',
    Customer_ID: 4470,
    Account_Type: 'Business',
    Transaction_Type: 'Transfer',
    Amount: 131.88,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10085',
    Date: '2024-04-12',
    Customer_ID: 9835,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 1231.76,
    Currency: 'GBP',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10086',
    Date: '2024-03-29',
    Customer_ID: 4295,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 2380.93,
    Currency: 'JPY',
    Status: 'Failed',
  },
  {
    Transaction_ID: 'TXN10087',
    Date: '2024-11-22',
    Customer_ID: 6107,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 4250.19,
    Currency: 'GBP',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10088',
    Date: '2024-05-20',
    Customer_ID: 7537,
    Account_Type: 'Checking',
    Transaction_Type: 'Transfer',
    Amount: 373.41,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10089',
    Date: '2024-10-15',
    Customer_ID: 7118,
    Account_Type: 'Savings',
    Transaction_Type: 'Payment',
    Amount: 2078.06,
    Currency: 'JPY',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10090',
    Date: '2024-11-26',
    Customer_ID: 8177,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 3152.53,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10091',
    Date: '2024-06-26',
    Customer_ID: 9479,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 980.23,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10092',
    Date: '2024-08-07',
    Customer_ID: 8397,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 3484.81,
    Currency: 'GBP',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10093',
    Date: '2024-10-02',
    Customer_ID: 2982,
    Account_Type: 'Savings',
    Transaction_Type: 'Withdrawal',
    Amount: 2476.94,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10094',
    Date: '2024-03-27',
    Customer_ID: 5061,
    Account_Type: 'Business',
    Transaction_Type: 'Payment',
    Amount: 1227.48,
    Currency: 'USD',
    Status: 'Completed',
  },
  {
    Transaction_ID: 'TXN10095',
    Date: '2024-03-02',
    Customer_ID: 4681,
    Account_Type: 'Business',
    Transaction_Type: 'Deposit',
    Amount: 3283.73,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10096',
    Date: '2024-05-08',
    Customer_ID: 2049,
    Account_Type: 'Business',
    Transaction_Type: 'Withdrawal',
    Amount: 37.67,
    Currency: 'USD',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10097',
    Date: '2024-10-28',
    Customer_ID: 6539,
    Account_Type: 'Savings',
    Transaction_Type: 'Transfer',
    Amount: 3757.31,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10098',
    Date: '2024-03-04',
    Customer_ID: 1344,
    Account_Type: 'Business',
    Transaction_Type: 'Payment',
    Amount: 3852.53,
    Currency: 'EUR',
    Status: 'Pending',
  },
  {
    Transaction_ID: 'TXN10099',
    Date: '2024-09-04',
    Customer_ID: 4770,
    Account_Type: 'Checking',
    Transaction_Type: 'Withdrawal',
    Amount: 541.87,
    Currency: 'USD',
    Status: 'Failed',
  },
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:800px; margin:0 auto; padding:20px; font-family:sans-serif;">

      <!-- ===== Q2 ===== -->
      <h1>Q2 — Employee Tree</h1>
      <label>Select employee: </label>
      <select [(ngModel)]="selectedEmployee" (ngModelChange)="onEmployeeChange()">
        <option *ngFor="let name of employeeNames" [value]="name">{{ name }}</option>
      </select>
      <div *ngIf="subordinates.length > 0" style="margin-top:10px">
        <strong>Subordinates of {{ selectedEmployee }}:</strong>
        <ul>
          <li *ngFor="let s of subordinates">{{ s }}</li>
        </ul>
      </div>
      <div *ngIf="selectedEmployee && subordinates.length === 0" style="margin-top:10px">
        {{ selectedEmployee }} has no subordinates.
      </div>

      <hr style="margin:40px 0"/>

      <!-- ===== Q3 ===== -->
      <h1>Q3 — Doctor Billing</h1>
      <div style="display:flex; gap:20px; margin-bottom:10px">
        <div>
          <label>Patient: </label>
          <select [(ngModel)]="selectedPatient">
            <option value="">All patients</option>
            <option *ngFor="let p of patientNames" [value]="p">{{ p }}</option>
          </select>
        </div>
        <div>
          <label>Month (YYYY-MM): </label>
          <input [(ngModel)]="selectedMonth" placeholder="e.g. 2024-01" style="padding:4px"/>
        </div>
      </div>
      <table border="1" cellpadding="6" style="border-collapse:collapse; width:100%">
        <thead style="background:#f0f0f0">
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>Total (R)</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of filteredConsultations">
            <td>{{ c.patient }}</td>
            <td>{{ c.date }}</td>
            <td>R{{ consultationTotal(c) }}</td>
          </tr>
        </tbody>
      </table>
      <p *ngIf="filteredConsultations.length === 0">No consultations found.</p>

      <hr style="margin:40px 0"/>

      <!-- ===== Q4 ===== -->
      <h1>Q4 — Transactions</h1>

      <h3>1. First 5 rows</h3>
      <table border="1" cellpadding="6" style="border-collapse:collapse; width:100%">
        <thead style="background:#f0f0f0">
          <tr>
            <th>ID</th><th>Date</th><th>Amount</th><th>Type</th><th>Currency</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let t of transactions.slice(0, 5)">
            <td>{{ t.Transaction_ID }}</td>
            <td>{{ t.Date }}</td>
            <td>{{ t.Amount }}</td>
            <td>{{ t.Transaction_Type }}</td>
            <td>{{ t.Currency }}</td>
          </tr>
        </tbody>
      </table>

      <h3>2. Amount aggregated by Transaction_Type and Currency</h3>
      <table border="1" cellpadding="6" style="border-collapse:collapse; width:100%">
        <thead style="background:#f0f0f0">
          <tr><th>Transaction_Type</th><th>Currency</th><th>Total Amount</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let row of aggregated">
            <td>{{ row.type }}</td>
            <td>{{ row.currency }}</td>
            <td>{{ row.total.toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>

      <h3>3. Count of Transfer transactions</h3>
      <p>Number of records with Transaction_Type = Transfer: <strong>{{ transferCount }}</strong></p>

    </div>
  `,
})
export class App {
  // Q2
  employeeNames = Object.keys(tree);
  selectedEmployee = '';
  subordinates: string[] = [];

  onEmployeeChange() {
    this.subordinates = findChildren(this.selectedEmployee, tree);
  }

  // Q3
  selectedPatient = '';
  selectedMonth = '';
  patientNames = [...new Set(consultations.map((c) => c.patient))];
  transactions = transactions;

  get filteredConsultations() {
    return consultations.filter((c) => {
      const matchPatient = this.selectedPatient
        ? c.patient === this.selectedPatient
        : true;
      const matchMonth = this.selectedMonth
        ? c.date.startsWith(this.selectedMonth)
        : true;
      return matchPatient && matchMonth;
    });
  }

  consultationTotal(c: Consultation): number {
    return Math.round((c.duration / 15) * 200 + c.diagnoseCost);
  }

  // Q4
  get aggregated() {
    const map = new Map<string, number>();
    for (const t of transactions) {
      const key = `${t.Transaction_Type}|${t.Currency}`;
      map.set(key, (map.get(key) ?? 0) + t.Amount);
    }
    return Array.from(map.entries())
      .map(([key, total]) => {
        const [type, currency] = key.split('|');
        return { type, currency, total };
      })
      .sort(
        (a, b) =>
          a.type.localeCompare(b.type) || a.currency.localeCompare(b.currency)
      );
  }

  get transferCount() {
    return transactions.filter((t) => t.Transaction_Type === 'Transfer').length;
  }
}

bootstrapApplication(App);

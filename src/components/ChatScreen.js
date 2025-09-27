import React, { useState, useRef, useEffect, useCallback } from 'react';
import { queryAccountName } from '../mocks/banks';
import { useDebounce } from '../hooks/useDebounce';
const ChatScreen = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'alu, chuyển lại cho t 100k tiền ăn hôm bữa',
      isSent: false,
      timestamp: '10:30',
    },
    {
      id: 4,
      text: 'qua stk này nha',
      isSent: false,
      timestamp: '10:30',
    },
    {
      id: 5,
      text: 'VCB\n 1234567',
      isSent: false,
      timestamp: '10:32',
    },
    {
      id: 2,
      text: 'okay đợi t chút',
      isSent: true,
      timestamp: '10:32',
    },
    // {
    //   id: 5,
    //   text: 12000,
    //   isSent: true,
    //   isReceipt: true,
    // },
  ]);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [transferData, setTransferData] = useState(null);

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        isSent: true,
        timestamp: getCurrentTime(),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleTransferPress = () => {
    setShowMoreMenu(false);
    setShowTransferModal(true);
  };

  const handleTransferConfirm = (data) => {
    setTransferData(data);
    setShowTransferModal(false);
    setShowPinModal(true);
  };

  const handlePinVerification = (pin, callback) => {
    if (pin === '123456') {
      setShowPinModal(false);
      setShowSuccessModal(true);
    } else {
      callback?.(false);
      alert('Invalid PIN. Please try again.');
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    setTransferData(null);
  };

  const sendReceiptMessage = (receiptText) => {
    const newMessage = {
      id: messages.length + 1,
      text: receiptText,
      isSent: true,
      isReceipt: true,
      timestamp: getCurrentTime(),
    };
    setMessages([...messages, newMessage]);
  };
  return (
    <div className='chat-container'>
      {/* Status Bar */}
      <div className='chat-header'>
        <div className='user-info'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
          >
            <path
              fill='currentColor'
              d='M14 17.75a.74.74 0 0 1-.53-.22l-5-5a.75.75 0 0 1 0-1.06l5-5a.75.75 0 0 1 1.06 1.06L10.06 12l4.47 4.47a.75.75 0 0 1 0 1.06a.74.74 0 0 1-.53.22'
            />
          </svg>
          <div>
            <span className='name'>Gia Bao</span>
            <div className='status'>Truy cập 5 phút trước</div>
          </div>
        </div>
        <div className='icon'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
          >
            <path
              fill='currentColor'
              d='M18.4 20.75h-.23a16.7 16.7 0 0 1-7.27-2.58a16.6 16.6 0 0 1-5.06-5.05a16.7 16.7 0 0 1-2.58-7.29A2.3 2.3 0 0 1 3.8 4.1a2.32 2.32 0 0 1 1.6-.84H8a2.36 2.36 0 0 1 2.33 2a9.3 9.3 0 0 0 .53 2.09a2.37 2.37 0 0 1-.54 2.49l-.61.61a12 12 0 0 0 3.77 3.75l.61-.6a2.37 2.37 0 0 1 2.49-.54a9.6 9.6 0 0 0 2.09.53a2.35 2.35 0 0 1 2 2.38v2.4a2.36 2.36 0 0 1-2.35 2.36ZM8 4.75H5.61a.87.87 0 0 0-.61.31a.83.83 0 0 0-.2.62a15.2 15.2 0 0 0 2.31 6.62a15 15 0 0 0 4.59 4.59a15.34 15.34 0 0 0 6.63 2.36A.9.9 0 0 0 19 19a.88.88 0 0 0 .25-.61V16a.86.86 0 0 0-.74-.87a11.4 11.4 0 0 1-2.42-.6a.87.87 0 0 0-.91.19l-1 1a.76.76 0 0 1-.9.12a13.53 13.53 0 0 1-5.11-5.1a.74.74 0 0 1 .12-.9l1-1a.85.85 0 0 0 .19-.9a11.3 11.3 0 0 1-.6-2.42a.87.87 0 0 0-.88-.77'
            />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='29px'
            height='29px'
            viewBox='0 0 24 24'
          >
            <path
              fill='currentColor'
              d='M13 18.75H6A2.75 2.75 0 0 1 3.25 16V8A2.75 2.75 0 0 1 6 5.25h7A2.75 2.75 0 0 1 15.75 8v8A2.75 2.75 0 0 1 13 18.75m-7-12A1.25 1.25 0 0 0 4.75 8v8A1.25 1.25 0 0 0 6 17.25h7A1.25 1.25 0 0 0 14.25 16V8A1.25 1.25 0 0 0 13 6.75Z'
            />
            <path
              fill='currentColor'
              d='M20 16.75a.8.8 0 0 1-.39-.11l-5-3a.75.75 0 0 1-.36-.64v-2a.75.75 0 0 1 .36-.64l5-3a.74.74 0 0 1 .76 0a.75.75 0 0 1 .38.65v8a.75.75 0 0 1-.38.65a.7.7 0 0 1-.37.09m-4.25-4.17l3.5 2.1V9.32l-3.5 2.1Z'
            />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='29'
            height='29'
            viewBox='0 0 24 24'
          >
            <path
              fill='currentColor'
              d='M19 12.75H8a.75.75 0 0 1 0-1.5h11a.75.75 0 0 1 0 1.5m0-4.5H8a.75.75 0 0 1 0-1.5h11a.75.75 0 0 1 0 1.5m0 9H8a.75.75 0 0 1 0-1.5h11a.75.75 0 0 1 0 1.5M5 8.5a1 1 0 0 1-.38-.07a1.5 1.5 0 0 1-.33-.22A1 1 0 0 1 4 7.5a1.05 1.05 0 0 1 .29-.71a.9.9 0 0 1 .33-.21a1 1 0 0 1 .76 0a1 1 0 0 1 .33.21A1.05 1.05 0 0 1 6 7.5a1 1 0 0 1-.29.71a1.5 1.5 0 0 1-.33.22A1 1 0 0 1 5 8.5M5 13a1 1 0 0 1-.38-.08a1.2 1.2 0 0 1-.33-.21A1 1 0 0 1 4 12a1.05 1.05 0 0 1 .29-.71a1.2 1.2 0 0 1 .33-.21A1 1 0 0 1 5.2 11l.18.06l.18.09a2 2 0 0 1 .15.12A1.05 1.05 0 0 1 6 12a1 1 0 0 1-1 1m0 4.5a1 1 0 0 1-.38-.07a1.5 1.5 0 0 1-.33-.22a1.2 1.2 0 0 1-.21-.33a.94.94 0 0 1 0-.76a1.2 1.2 0 0 1 .21-.33a1 1 0 0 1 1.09-.21a1 1 0 0 1 .33.21a1.2 1.2 0 0 1 .21.33a.94.94 0 0 1 0 .76a1.2 1.2 0 0 1-.21.33a1 1 0 0 1-.71.29'
            />
          </svg>
        </div>
      </div>

      {/* Messages */}
      <div className='messages-container'>
        {messages.map((msg, index) =>
          msg.isReceipt ? (
            <div
              key={msg.id}
              className={`message-wrapper receipt ${
                msg.isSent ? 'sent' : 'received'
              } ${
                msg.isSent
                  ? 'message-sent-animation'
                  : 'message-received-animation'
              }`}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div
                className={`message-bubble receipt-message ${
                  msg.isSent ? 'sent' : 'received'
                }`}
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  viewBox='0 0 48 48'
                >
                  <defs>
                    <mask id='SVGIQLGgV2F'>
                      <g fill='none' stroke-linejoin='round' stroke-width='4'>
                        <path
                          fill='#fff'
                          stroke='#fff'
                          d='M24 44a19.94 19.94 0 0 0 14.142-5.858A19.94 19.94 0 0 0 44 24a19.94 19.94 0 0 0-5.858-14.142A19.94 19.94 0 0 0 24 4A19.94 19.94 0 0 0 9.858 9.858A19.94 19.94 0 0 0 4 24a19.94 19.94 0 0 0 5.858 14.142A19.94 19.94 0 0 0 24 44Z'
                        />
                        <path
                          stroke='#000'
                          stroke-linecap='round'
                          d='m16 24l6 6l12-12'
                        />
                      </g>
                    </mask>
                  </defs>
                  <path
                    fill='#0033ca'
                    d='M0 0h48v48H0z'
                    mask='url(#SVGIQLGgV2F)'
                  />
                </svg>
                <div style={{ fontWeight: 500, textAlign: 'right' }}>
                  <span style={{ fontSize: 28 }}>{msg.text}</span>
                  <br />
                  Chuyển với Zalopay
                  <div className='timestamp'>{msg.timestamp}</div>
                </div>
              </div>
            </div>
          ) : (
            <div
              key={msg.id}
              className={`message-wrapper ${msg.isSent ? 'sent' : 'received'} ${
                msg.isSent
                  ? 'message-sent-animation'
                  : 'message-received-animation'
              }`}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div
                className={`message-bubble ${
                  msg.isSent ? 'sent' : 'received'
                } ${msg.isReceipt ? 'receipt-message' : ''}`}
              >
                {msg.text}
                <div className='timestamp'>{msg.timestamp}</div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Input Bar */}
      <div
        className='input-container'
        style={{ paddingBottom: showMoreMenu ? 4 : 35 }}
      >
        <textarea
          className='text-input'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder='Tin nhắn'
          rows={1}
        />
        {!message.length ? (
          <div className='action send-button-animation'>
            <svg
              onClick={() => setShowMoreMenu((prev) => !prev)}
              xmlns='http://www.w3.org/2000/svg'
              width='24'
              height='24'
              viewBox='0 0 24 24'
            >
              <path
                fill='currentColor'
                fill-rule='evenodd'
                d='M2.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 0 1-5.5 0M5 10.75a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5M9.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 0 1-5.5 0M12 10.75a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5m7-1.5a2.75 2.75 0 1 0 0 5.5a2.75 2.75 0 0 0 0-5.5M17.75 12a1.25 1.25 0 1 1 2.5 0a1.25 1.25 0 0 1-2.5 0'
                clip-rule='evenodd'
              />
            </svg>

            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='24'
              height='24'
              viewBox='0 0 16 16'
            >
              <path
                fill='none'
                stroke='currentColor'
                d='M4 14.5h8M8 14v-2m0 0a4 4 0 0 1-4-4V6m4 6a4 4 0 0 0 4-4V6m-4 4a2 2 0 0 1-2-2V3.5a2 2 0 1 1 4 0V8a2 2 0 0 1-2 2Z'
                stroke-width='1'
              />
            </svg>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='29'
              height='29'
              viewBox='0 0 24 24'
            >
              <path
                fill='currentColor'
                d='M7.5 9a2.5 2.5 0 1 1 5 0a2.5 2.5 0 0 1-5 0M10 7.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3'
              />
              <path
                fill='currentColor'
                d='M13.623 3.5h-3.246c-1.1 0-1.958 0-2.645.056c-.698.057-1.265.175-1.775.434A4.5 4.5 0 0 0 3.99 5.957c-.26.51-.377 1.077-.434 1.775C3.5 8.42 3.5 9.276 3.5 10.377v3.246c0 .946 0 1.712.036 2.345q.004.097.012.2l.003.031c.035.466.095.874.204 1.246q.091.314.235.598a4.5 4.5 0 0 0 1.967 1.967c.51.26 1.077.377 1.775.434c.687.056 1.544.056 2.645.056h3.246c1.1 0 1.958 0 2.645-.056c.698-.057 1.265-.175 1.775-.434a4.5 4.5 0 0 0 1.967-1.967c.496-.975.493-2.153.49-3.241l-.001-.342l.001-.837v-3.246c0-1.1 0-1.958-.056-2.645c-.057-.698-.175-1.265-.434-1.775a4.5 4.5 0 0 0-1.967-1.967c-.51-.26-1.077-.377-1.775-.434c-.687-.056-1.544-.056-2.645-.056m-9.07 12.686l-.006-.07c-.041-.628.603-1.25 1.079-1.709q.115-.11.212-.207c.252-.254.423-.369.576-.424a1.5 1.5 0 0 1 1.03 0c.152.055.323.17.575.424c.255.257.556.617.984 1.13a1.33 1.33 0 0 0 1.98.073l3.003-3.111c.087-.09.178-.192.272-.297c.345-.386.738-.826 1.197-.979a1.5 1.5 0 0 1 .947 0c.773.258 1.499 1.129 2.13 1.886c.234.28.454.545.66.757c.251.261.308.411.307.763c-.003.87-.02 1.507-.075 2.005c-.057.505-.153.862-.305 1.162a3.5 3.5 0 0 1-1.53 1.53c-.346.176-.766.276-1.402.328c-.642.053-1.459.053-2.587.053h-3.2c-1.128 0-1.945 0-2.586-.053c-.637-.052-1.057-.152-1.403-.328a3.5 3.5 0 0 1-1.592-1.663c-.138-.321-.22-.713-.266-1.27M19.5 12.54l-.925-.958a18 18 0 0 0-.976-.968c-.283-.248-.558-.439-.881-.546a2.5 2.5 0 0 0-1.579 0c-.323.107-.598.298-.88.546c-.275.24-.588.565-.977.968l-3.019 3.126a.33.33 0 0 1-.492-.018l-.015-.018c-.41-.491-.738-.885-1.027-1.177c-.296-.298-.59-.53-.942-.659a2.5 2.5 0 0 0-1.717 0c-.352.13-.645.36-.942.66a12 12 0 0 0-.628.7V10.4c0-1.128 0-1.945.053-2.586c.052-.637.152-1.057.328-1.403a3.5 3.5 0 0 1 1.53-1.53c.346-.176.766-.276 1.403-.328C8.455 4.5 9.272 4.5 10.4 4.5h3.2c1.128 0 1.945 0 2.586.053c.637.052 1.057.152 1.403.328a3.5 3.5 0 0 1 1.53 1.53c.176.346.276.766.328 1.403c.053.641.053 1.458.053 2.586z'
              />
            </svg>
          </div>
        ) : (
          <svg
            className='send-button-animation'
            onClick={sendMessage}
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
          >
            <pathå
              fill='#0085fe'
              d='m12.815 12.197l-7.532 1.255a.5.5 0 0 0-.386.318L2.3 20.728c-.248.64.421 1.25 1.035.942l18-9a.75.75 0 0 0 0-1.341l-18-9c-.614-.307-1.283.303-1.035.942l2.598 6.958a.5.5 0 0 0 .386.318l7.532 1.255a.2.2 0 0 1 0 .395'
            />
          </svg>
        )}
      </div>
      {showMoreMenu && (
        <div style={{ backgroundColor: 'white', height: 155, padding: 20 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: 52,
              alignContent: 'center',
              alignItems: 'center',
              userSelect: 'none',
              cursor: 'pointer',
            }}
            onClick={handleTransferPress}
          >
            <img
              style={{ width: 52, height: 'auto' }}
              src='/assets/img/Zalopay_logo.jpeg'
              alt='Zalopay_logo'
              srcset=''
            />
            <span
              style={{
                fontWeight: 'normal',
                textAlign: 'center',
                fontSize: 10,
              }}
            >
              Chuyển bằng Zalopay
            </span>
          </div>
        </div>
      )}
      {/* More Menu Modal */}
      {/* {showMoreMenu && (
        <div className='modal-overlay' onClick={() => setShowMoreMenu(false)}>
          <div className='more-menu' onClick={(e) => e.stopPropagation()}>
            <div className='menu-item' onClick={handleTransferPress}>
              <span className='menu-icon'>💳</span>
              <span className='menu-text'>Chuyển với Zalopay</span>
            </div>
          </div>
        </div>
      )} */}

      {/* Transfer Modal */}
      <TransferModal
        show={showTransferModal}
        onClose={() => setShowTransferModal(false)}
        onConfirm={handleTransferConfirm}
      />

      {/* PIN Verification Modal */}
      <PinModal
        show={showPinModal}
        onClose={() => setShowPinModal(false)}
        onVerify={handlePinVerification}
      />

      {/* Success Modal */}
      <SuccessModal
        show={showSuccessModal}
        onClose={handleSuccessClose}
        transferData={transferData}
        onSendMessage={sendReceiptMessage}
      />
    </div>
  );
};

const TransferModal = ({ show, onClose, onConfirm }) => {
  const [formData, setFormData] = useState({
    bankName: '',
    accountNumber: '',
    accountName: '',
    amount: 0,
  });

  const [isQuerying, setIsQuerying] = useState(false);
  const [queryTrigger, setQueryTrigger] = useState({
    bankName: '',
    accountNumber: '',
  });
  const debouncedQuery = useDebounce(queryTrigger, 800);
  useEffect(() => {
    const checkAccountName = async () => {
      const { accountNumber, bankName } = debouncedQuery;
      if (!accountNumber || !bankName) {
        setFormData((prev) => ({
          ...prev,
          accountName: '',
        }));
        return;
      }
      setIsQuerying(true);

      // Fake loading
      setTimeout(() => {
        const accountName = queryAccountName(bankName, accountNumber);
        setFormData((prev) => ({
          ...prev,
          accountName: accountName || '',
        }));
        setIsQuerying(false);
      }, 1000);
    };
    checkAccountName();
  }, [debouncedQuery]);

  const formatVietnameseNumber = (value) => {
    if (!value) return '';
    const numericValue = parseFloat(value.toString().replace(/[^\d]/g, ''));
    if (isNaN(numericValue)) return '';

    return new Intl.NumberFormat('vi-VN').format(numericValue);
  };

  // Add function to get numeric value without commas
  const getNumericValue = (value) => {
    return value.toString().replace(/[^\d]/g, '');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'amount') {
      // Format the amount with commas for display
      const formattedValue = formatVietnameseNumber(value);
      setFormData((prev) => ({
        ...prev,
        [name]: formattedValue,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));

      if (name === 'bankName' || name === 'accountNumber') {
        const newBankName = name === 'bankName' ? value : formData.bankName;
        const newAccountNumber =
          name === 'accountNumber' ? value : formData.accountNumber;
        setQueryTrigger({
          bankName: newBankName,
          accountNumber: newAccountNumber,
        });
      }
    }
  };

  const handlePaste = useCallback(
    async (e) => {
      try {
        e.preventDefault();
        e.stopPropagation();
        const text = await navigator.clipboard.readText();

        setFormData((prev) => ({
          ...prev,
          accountNumber: text,
        }));
        setQueryTrigger({
          bankName: formData.bankName,
          accountNumber: text,
        });
      } catch (error) {
        console.log('Clipboard access denied');
      }
    },
    [formData.bankName]
  );
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.bankName ||
      !formData.accountNumber ||
      !formData.accountName ||
      !formData.amount
    ) {
      alert('Please fill in all fields');
      return;
    }

    const numericAmount = parseFloat(getNumericValue(formData.amount));
    if (isNaN(parseFloat(numericAmount)) || parseFloat(numericAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    const transferData = {
      ...formData,
      amount: numericAmount,
      timestamp: new Date().toISOString(),
    };
    setQueryTrigger({ bankName: '', accountNumber: '' });
    onConfirm(transferData);
    setFormData({
      bankName: '',
      accountNumber: '',
      accountName: '',
      amount: 0,
    });
  };

  const handleClose = () => {
    setFormData({
      bankName: '',
      accountNumber: '',
      accountName: '',
      amount: 0,
    });
    setQueryTrigger({ bankName: '', accountNumber: '' });
    setIsQuerying(false);
    onClose();
  };

  if (!show) return null;

  return (
    <div className='modal-overlay' onClick={handleClose}>
      <div className='modal-content' onClick={(e) => e.stopPropagation()}>
        <div className='modal-header'>
          <h2 className='modal-title'>Chuyển tiền bằng Zalopay</h2>
          <button className='close-button' onClick={handleClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className='modal-body'>
            <div className='form-group'>
              <div className='currency-wrapper'>
                {' '}
                <input
                  type='text'
                  name='amount'
                  className='form-input amount'
                  style={{
                    fontSize: 23,
                    color: '#0033ca',
                    textAlign: 'center',
                  }}
                  value={formData.amount}
                  onChange={handleInputChange}
                  // placeholder='Enter amount'
                />
              </div>
            </div>
            <div className='form-group'>
              <label className='form-label'>Tên ngân hàng</label>
              <input
                type='text'
                name='bankName'
                className='form-input'
                value={formData.bankName}
                onChange={handleInputChange}
                placeholder='Nhập tên ngân hàng'
              />
            </div>

            <div className='form-group'>
              <label className='form-label'>Số tài khoản / Số thẻ</label>
              <div className='account-number'>
                <input
                  type='text'
                  name='accountNumber'
                  className='form-input account-number'
                  value={formData.accountNumber}
                  onChange={handleInputChange}
                  placeholder='Nhập số tài khoản / thẻ'
                />
                <span className='paste-account' onClick={handlePaste}>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='24'
                    height='24'
                    viewBox='0 0 24 24'
                  >
                    <g fill='none' fill-rule='evenodd'>
                      <path d='m12.594 23.258l-.012.002l-.071.035l-.02.004l-.014-.004l-.071-.036q-.016-.004-.024.006l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.016-.018m.264-.113l-.014.002l-.184.093l-.01.01l-.003.011l.018.43l.005.012l.008.008l.201.092q.019.005.029-.008l.004-.014l-.034-.614q-.005-.019-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.003-.011l.018-.43l-.003-.012l-.01-.01z' />
                      <path
                        fill='#0033ca'
                        d='M6.268 3A2 2 0 0 1 8 2h5a2 2 0 0 1 1.732 1H16a2 2 0 0 1 2 2v4h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM6 5H5v12h4v-6a2 2 0 0 1 2-2h5V5h-1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2m5 6v9h8v-9zm2-7H8v1h5z'
                      />
                    </g>
                  </svg>
                  <span>Dán</span>
                </span>
              </div>
            </div>

            <div className='form-group' style={{ minHeight: 54 }}>
              <label className='form-label'>Tên người nhận </label>
              <div>
                {isQuerying ? (
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='24'
                    height='24'
                    viewBox='0 0 24 24'
                  >
                    <path
                      fill='#0085fe'
                      d='M12 2A10 10 0 1 0 22 12A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8A8 8 0 0 1 12 20Z'
                      opacity='0.5'
                    />
                    <path
                      fill='#0085fe'
                      d='M20 12h2A10 10 0 0 0 12 2V4A8 8 0 0 1 20 12Z'
                    >
                      <animateTransform
                        attributeName='transform'
                        dur='1s'
                        from='0 12 12'
                        repeatCount='indefinite'
                        to='360 12 12'
                        type='rotate'
                      />
                    </path>
                  </svg>
                ) : (
                  formData.accountName
                )}
              </div>
            </div>
          </div>

          <div className='modal-footer'>
            <button
              type='button'
              className='btn btn-secondary'
              onClick={handleClose}
            >
              Huỷ
            </button>
            <button type='submit' className='btn btn-primary'>
              Chuyển
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PinModal = ({ show, onClose, onVerify }) => {
  const [pin, setPin] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  const handlePinChange = (value, index) => {
    if (value.length > 1) return; // Prevent multiple characters

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Verify all pin has value
    if (newPin.every((pin) => pin) && newPin.length === 6) {
      handleVerify(newPin);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (autoVerifyPin) => {
    const fullPin = autoVerifyPin ? autoVerifyPin.join('') : pin.join('');
    if (fullPin.length !== 6) {
      alert('Please enter a 6-digit PIN');
      return;
    }
    setPin(['', '', '', '', '', '']);
    onVerify(fullPin, (result) => {
      if (result) return;
      inputRefs.current[0]?.focus();
    });
  };

  const handleClose = () => {
    setPin(['', '', '', '', '', '']);
    onClose();
  };

  if (!show) return null;

  return (
    <div className='modal-overlay' onClick={handleClose}>
      <div className='modal-content' onClick={(e) => e.stopPropagation()}>
        <div className='modal-header'>
          <h2 className='modal-title'>Xác thực OTP</h2>
        </div>

        <div className='modal-body'>
          <p className='pin-subtitle'>Nhập mã PIN của bạn để xác nhận</p>

          <div className='pin-container'>
            {pin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type='password'
                className='pin-input'
                value={digit}
                onChange={(e) => handlePinChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                maxLength={1}
              />
            ))}
          </div>

          <p className='pin-hint'>Demo PIN: 123456</p>
        </div>

        <div className='modal-footer'>
          <button className='btn btn-secondary' onClick={handleClose}>
            Huỷ
          </button>
          {/* <button className='btn btn-primary' onClick={(e) => handleVerify()}>
            Xác nhận
          </button> */}
        </div>
      </div>
    </div>
  );
};

const SuccessModal = ({ show, onClose, transferData, onSendMessage }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleShare = () => {
    const receiptMessage = `${formatAmount(transferData.amount)}`;

    // Send to chatbox
    onSendMessage(receiptMessage);

    // Close the success modal after sending
    onClose();
  };
  const handleSaveImage = () => {
    // Create a canvas to generate an image of the receipt
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = 400;
    canvas.height = 600;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 400, 600);

    // Header
    ctx.fillStyle = '#2196F3';
    ctx.fillRect(0, 0, 400, 80);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Transfer Receipt', 200, 50);

    // Success icon
    ctx.fillStyle = '#4CAF50';
    ctx.beginPath();
    ctx.arc(200, 140, 40, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px Arial';
    ctx.fillText('✓', 200, 150);

    // Details
    ctx.fillStyle = '#333333';
    ctx.font = '16px Arial';
    ctx.textAlign = 'left';

    const details = [
      `Amount: ${formatAmount(transferData.amount)}`,
      `Bank: ${transferData.bankName}`,
      `Account: ${transferData.accountNumber}`,
      `Recipient: ${transferData.accountName}`,
      `Date: ${formatDate(transferData.timestamp)}`,
    ];

    details.forEach((detail, index) => {
      ctx.fillText(detail, 50, 220 + index * 30);
    });

    ctx.fillStyle = '#4CAF50';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('✅ Transaction Completed', 200, 400);

    // Convert to blob and trigger download
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'transfer-receipt.png';
      a.click();
      URL.revokeObjectURL(url);
    });

    alert('Receipt image saved successfully!');
  };

  if (!show || !transferData) return null;

  return (
    <div className='modal-overlay' onClick={onClose}>
      <div className='modal-content' onClick={(e) => e.stopPropagation()}>
        <div className='modal-body'>
          <div className='success-icon'>
            <span className='success-checkmark'>✓</span>
          </div>

          <h2 className='success-title'>
            Chuyển thành công {formatAmount(transferData.amount)}!
          </h2>

          <div className='receipt-container'>
            <div className='receipt-header'>
              <h3 className='receipt-title'>Hoá đơn</h3>
            </div>

            <div className='receipt-content'>
              <div className='detail-row'>
                <span className='detail-label'>Ngân hàng nhận:</span>
                <span className='detail-value'>{transferData.bankName}</span>
              </div>

              <div className='detail-row'>
                <span className='detail-label'>Người nhận:</span>
                <span className='detail-value'>
                  {transferData.accountName}
                  <br />
                  {transferData.accountNumber}
                </span>
              </div>

              <div className='detail-row'>
                <span className='detail-label'>Ngày chuyển:</span>
                <span className='detail-value'>
                  {formatDate(transferData.timestamp)}
                </span>
              </div>
            </div>
          </div>

          <div className='action-buttons'>
            <button className='btn btn-share' onClick={handleShare}>
              Chia sẻ
            </button>
            <button className='btn btn-save' onClick={handleSaveImage}>
              Lưu ảnh
            </button>
          </div>

          <button
            className='btn btn-primary'
            onClick={onClose}
            style={{ width: '100%' }}
          >
            Thoát
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;

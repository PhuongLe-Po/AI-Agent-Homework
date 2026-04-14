const localMyInfo = {
  message: 'Đăng nhập thành công',
  profile: {
    avatar_url:
      'https://lh3.googleusercontent.com/a/ACg8ocKulXYCf_CsCXttwoKqHs75GT574vc5N2J9FCMbqgh0m2khzMo2=s96-c',
    birthday: '1988-10-10',
    email: 'phuongle.sale@gmail.com',
    facebook: '',
    fullname: 'Phương Lê',
    id: 3422,
    phone: '0968605010',
    preferred_name: 'Phương',
    title: 'Chị',
    zalo_name: 'Popo'
  },
  quest_id: 'XLyMH8Fbny7aKUyBqhnCiA'
};

const friendInfo = {
  fullname: 'Anh Thanh Hà Nguyễn',
  avatar_url:
    'https://lh3.googleusercontent.com/a/ACg8ocLZvfmRZrCRQxKhL3iBkwT02uTRKXAWmV3sV56u7q8vod5dYD4=s96-c',
  quest_id: 'VHJBbmdEZU4yMDI2IW7fFg',
  email: 'friend_147@example.com',
  phone: '0900-xxx-xxx',
  facebook: 'fb.com/user_147',
  zalo_name: 'zalo_user',
  title: 'Học viên Agent SEE',
  hobbies: 'Yoga, Đọc sách self-help',
  habits: 'Dậy sớm 5h30, Thiền 10 phút/ngày'
};

const submitBtn = document.getElementById('submit-btn');
const statusNode = document.getElementById('status');
const step1Endpoint =
  'https://trangden.vn/agentsee/api/bai-tap/3422/08cecd71a61ffa60e8197eb78b6193f2/tuan-1/quest-1/step-1';
const submitEndpoint = `${step1Endpoint}/submit`;

async function canvasToBlob(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

async function fetchLatestMyInfo() {
  const tryMethods = ['POST', 'GET'];

  for (const method of tryMethods) {
    try {
      const res = await fetch(step1Endpoint, { method });
      if (!res.ok) continue;
      const data = await res.json();
      if (data && data.profile && data.quest_id) {
        return data;
      }
    } catch (_error) {
      // thử method tiếp theo
    }
  }

  return localMyInfo;
}

submitBtn.addEventListener('click', async () => {
  try {
    submitBtn.disabled = true;
    statusNode.textContent = 'Đang lấy thông tin mới nhất và gửi bài...';

    const liveMyInfo = await fetchLatestMyInfo();
    const canvas = await html2canvas(document.body, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#0f172a'
    });
    const blob = await canvasToBlob(canvas);

    if (!blob) {
      throw new Error('Không thể tạo ảnh PNG.');
    }

    const formData = new FormData();
    formData.append('screenshot', blob, 'portfolio.png');
    formData.append('my_info', JSON.stringify(liveMyInfo));
    formData.append('friend_info', JSON.stringify(friendInfo));

    const response = await fetch(submitEndpoint, {
      method: 'POST',
      body: formData
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.message || 'Gửi bài thất bại.');
    }

    statusNode.textContent = `Nộp thành công: ${payload.message || 'OK'}`;
  } catch (error) {
    statusNode.textContent = `Có lỗi: ${error.message}`;
  } finally {
    submitBtn.disabled = false;
  }
});

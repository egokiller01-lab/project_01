import type { Locale } from "../types";

type PrivacyNotice = {
  title: string;
  contactNote: string;
  sections: { title: string; text: string }[];
  contact: string;
};

export const privacyCopy: Record<Locale, PrivacyNotice> = {
  ko: {
    title: "개인정보 안내",
    contactNote: "기술상담과 견적 문의는 위 연락처로 전화하거나 이메일을 보내 주세요.",
    sections: [
      { title: "홈페이지 문의", text: "홈페이지에는 문의 입력이나 파일 첨부 기능이 없습니다. 현재 홈페이지에서는 온라인 문의를 접수하지 않습니다. 전화나 이메일 링크를 누르면 고객의 전화 또는 메일 앱이 열립니다." },
      { title: "전화·이메일 상담", text: "상담을 요청하시면 연락을 받은 법인이 회신과 기술 검토에 필요한 연락처와 고객이 제공한 공정 정보를 처리합니다. 문의에 필요한 정보만 보내 주시고, 기밀 도면이나 개인 식별 서류는 보내기 전에 담당자와 협의해 주세요." },
      { title: "보관과 삭제 문의", text: "과거 홈페이지에서 전송을 시도한 문의의 처리 여부도 확인을 요청하실 수 있습니다. 전화·이메일로 전달한 자료의 보관기간 확인, 열람, 정정 또는 삭제 요청은 처음 연락한 법인에 문의해 주세요. 요청 시 문의 날짜와 회신받을 연락처를 알려 주세요." },
    ],
    contact: "법인별 전화·이메일 보기",
  },
  en: {
    title: "Privacy notice",
    contactNote: "For technical advice or a quotation, call or email one of the offices above.",
    sections: [
      { title: "Inquiries on this website", text: "This website has no inquiry form or file upload. The website currently does not accept online submissions. Phone and email links open your own calling or email application." },
      { title: "Phone and email inquiries", text: "The office you contact uses your contact details and the process information you provide to respond and assess your request. Share only what is needed. Please speak with the office before sending confidential drawings or identity documents." },
      { title: "Retention and deletion requests", text: "You may also ask whether an inquiry you previously tried to submit through the website was received. For information about how long material sent by phone or email is kept, or to request access, correction or deletion, contact the office that received your inquiry. Include the date of the inquiry and a way to reach you." },
    ],
    contact: "View office phone numbers and email addresses",
  },
  vi: {
    title: "Thông báo về quyền riêng tư",
    contactNote: "Để được tư vấn kỹ thuật hoặc nhận báo giá, vui lòng gọi điện hoặc gửi email cho một trong các văn phòng ở trên.",
    sections: [
      { title: "Liên hệ qua trang web", text: "Trang web không có biểu mẫu liên hệ hoặc chức năng tải tệp lên. Hiện tại trang web không tiếp nhận yêu cầu qua biểu mẫu trực tuyến. Liên kết điện thoại và email mở ứng dụng tương ứng trên thiết bị của quý khách." },
      { title: "Tư vấn qua điện thoại và email", text: "Đơn vị nhận yêu cầu sử dụng thông tin liên hệ và thông tin quy trình do quý khách cung cấp để phản hồi và tư vấn kỹ thuật. Vui lòng chỉ cung cấp thông tin cần thiết và trao đổi với người phụ trách trước khi gửi bản vẽ mật hoặc giấy tờ tùy thân." },
      { title: "Thời hạn lưu giữ và yêu cầu xóa", text: "Quý khách cũng có thể yêu cầu kiểm tra xem yêu cầu từng gửi qua trang web đã được tiếp nhận hay chưa. Để hỏi về thời hạn lưu giữ tài liệu đã gửi qua điện thoại hoặc email, hoặc yêu cầu truy cập, chỉnh sửa hay xóa thông tin, vui lòng liên hệ đơn vị đã tiếp nhận. Hãy cung cấp ngày liên hệ và thông tin để đơn vị phản hồi." },
    ],
    contact: "Xem số điện thoại và email của các văn phòng",
  },
};

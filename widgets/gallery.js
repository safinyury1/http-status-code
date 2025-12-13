'use client'
import Image from "next/image";

const basicStatusOptions = [
  { code: 100, name: "Continue", image: "https://http.cat/100" },
  { code: 101, name: "Switching Protocols", image: "https://http.cat/101" },
  { code: 102, name: "Processing", image: "https://http.cat/102" },
  { code: 103, name: "Early Hints", image: "https://http.cat/103" },
  { code: 200, name: "OK", image: "https://http.cat/200" },
  { code: 201, name: "Created", image: "https://http.cat/201" },
  { code: 202, name: "Accepted", image: "https://http.cat/202" },
  { code: 203, name: "Non-Authoritative Information", image: "https://http.cat/203" },
  { code: 204, name: "No Content", image: "https://http.cat/204" },
  { code: 205, name: "Reset Content", image: "https://http.cat/205" },
  { code: 206, name: "Partial Content", image: "https://http.cat/206" },
  { code: 207, name: "Multi-Status", image: "https://http.cat/207" },
  { code: 208, name: "Already Reported", image: "https://http.cat/208" },
  { code: 214, name: "Transformation Applied", image: "https://http.cat/214" },
  { code: 226, name: "IM Used", image: "https://http.cat/226" },
  { code: 300, name: "Multiple Choices", image: "https://http.cat/300" },
  { code: 301, name: "Moved Permanently", image: "https://http.cat/301" },
  { code: 302, name: "Found", image: "https://http.cat/302" },
  { code: 303, name: "See Other", image: "https://http.cat/303" },
  { code: 304, name: "Not Modified", image: "https://http.cat/304" },
  { code: 305, name: "Use Proxy", image: "https://http.cat/305" },
  { code: 307, name: "Temporary Redirect", image: "https://http.cat/307" },
  { code: 308, name: "Permanent Redirect", image: "https://http.cat/308" },
  { code: 400, name: "Bad Request", image: "https://http.cat/400" },
  { code: 401, name: "Unauthorized", image: "https://http.cat/401" },
  { code: 402, name: "Payment Required", image: "https://http.cat/402" },
  { code: 403, name: "Forbidden", image: "https://http.cat/403" },
  { code: 404, name: "Not Found", image: "https://http.cat/404" },
  { code: 405, name: "Method Not Allowed", image: "https://http.cat/405" },
  { code: 406, name: "Not Acceptable", image: "https://http.cat/406" },
  { code: 407, name: "Proxy Authentication Required", image: "https://http.cat/407" },
  { code: 408, name: "Request Timeout", image: "https://http.cat/408" },
  { code: 409, name: "Conflict", image: "https://http.cat/409" },
  { code: 410, name: "Gone", image: "https://http.cat/410" },
  { code: 411, name: "Length Required", image: "https://http.cat/411" },
  { code: 412, name: "Precondition Failed", image: "https://http.cat/412" },
  { code: 413, name: "Payload Too Large", image: "https://http.cat/413" },
  { code: 414, name: "URI Too Long", image: "https://http.cat/414" },
  { code: 415, name: "Unsupported Media Type", image: "https://http.cat/415" },
  { code: 416, name: "Range Not Satisfiable", image: "https://http.cat/416" },
  { code: 417, name: "Expectation Failed", image: "https://http.cat/417" },
  { code: 418, name: "I'm a teapot", image: "https://http.cat/418" },
  { code: 419, name: "Authentication Timeout", image: "https://http.cat/419" },
  { code: 420, name: "Enhance Your Calm", image: "https://http.cat/420" },
  { code: 421, name: "Misdirected Request", image: "https://http.cat/421" },
  { code: 422, name: "Unprocessable Entity", image: "https://http.cat/422" },
  { code: 423, name: "Locked", image: "https://http.cat/423" },
  { code: 424, name: "Failed Dependency", image: "https://http.cat/424" },
  { code: 425, name: "Too Early", image: "https://http.cat/425" },
  { code: 426, name: "Upgrade Required", image: "https://http.cat/426" },
  { code: 428, name: "Precondition Required", image: "https://http.cat/428" },
  { code: 429, name: "Too Many Requests", image: "https://http.cat/429" },
  { code: 431, name: "Request Header Fields Too Large", image: "https://http.cat/431" },
  { code: 444, name: "No Response", image: "https://http.cat/444" },
  { code: 450, name: "Blocked by Windows Parental Controls", image: "https://http.cat/450" },
  { code: 451, name: "Unavailable For Legal Reasons", image: "https://http.cat/451" },
  { code: 495, name: "SSL Certificate Error", image: "https://http.cat/495" },
  { code: 496, name: "SSL Certificate Required", image: "https://http.cat/496" },
  { code: 497, name: "HTTP Request Sent to HTTPS Port", image: "https://http.cat/497" },
  { code: 498, name: "Token expired/invalid", image: "https://http.cat/498" },
  { code: 499, name: "Client Closed Request", image: "https://http.cat/499" },
  { code: 500, name: "Internal Server Error", image: "https://http.cat/500" },
  { code: 501, name: "Not Implemented", image: "https://http.cat/501" },
  { code: 502, name: "Bad Gateway", image: "https://http.cat/502" },
  { code: 503, name: "Service Unavailable", image: "https://http.cat/503" },
  { code: 504, name: "Gateway Timeout", image: "https://http.cat/504" },
  { code: 506, name: "Variant Also Negotiates", image: "https://http.cat/506" },
  { code: 507, name: "Insufficient Storage", image: "https://http.cat/507" },
  { code: 508, name: "Loop Detected", image: "https://http.cat/508" },
  { code: 509, name: "Bandwidth Limit Exceeded", image: "https://http.cat/509" },
  { code: 510, name: "Not Extended", image: "https://http.cat/510" },
  { code: 511, name: "Network Authentication Required", image: "https://http.cat/511" },
  { code: 521, name: "Web Server Is Down", image: "https://http.cat/521" },
  { code: 522, name: "Connection Timed Out", image: "https://http.cat/522" },
  { code: 523, name: "Origin Is Unreachable", image: "https://http.cat/523" },
  { code: 525, name: "SSL Handshake Failed", image: "https://http.cat/525" },
  { code: 530, name: "Site Frozen", image: "https://http.cat/530" },
  { code: 599, name: "Network connect timeout error", image: "https://http.cat/599" },
];

export const Gallery = () => {
  const categories = {
    "1xx Информационные": basicStatusOptions.filter(cat => cat.code >= 100 && cat.code < 200),
    "2xx Успешные": basicStatusOptions.filter(cat => cat.code >= 200 && cat.code < 300),
    "3xx Перенаправления": basicStatusOptions.filter(cat => cat.code >= 300 && cat.code < 400),
    "4xx Ошибки клиента": basicStatusOptions.filter(cat => cat.code >= 400 && cat.code < 500),
    "5xx Ошибки сервера": basicStatusOptions.filter(cat => cat.code >= 500 && cat.code < 600),
  };

  return (
    <div className="min-h-screen py-12 px-4" id="gallery"> 
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-[40px] font-bold font-[Arsenal] mb-[50px]">
        	Галерея HTTP Котов
      	</h2>


        {/* Проходим по всем категориям */}
        {Object.entries(categories).map(([categoryName, cats]) => (
          <div key={categoryName} className="mb-20 last:mb-0">
            
            {/* Название категории */}
            <div className="mb-8">
              <h2 className="text-[40px] font-bold font-[Arsenal] text-[#C83241] mb-3">
                {categoryName}
              </h2>
              <div className="h-1.5 w-32 bg-gradient-to-r"></div>
            </div>

            {/* Сетка котов в категории */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-8">
              {cats.map((cat, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2a] rounded-2xl overflow-hidden border-2 border-[#C83241] transition-colors duration-300 hover:shadow-[#C83241]/20"
                >
                  {/* Картинка кота */}
                  <div className="relative h-64">
                    <Image
                      src={cat.image}
                      alt={`HTTP ${cat.code} - ${cat.name}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 25vw"
                      unoptimized
                    />
                  </div>
                  
                  {/* Информация под картинкой */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-[#C83241] text-[36px] font-bold font-[Arsenal] leading-none">
                        {cat.code}
                      </div>
                    </div>
                    <div className="text-white text-[20px] font-[Arsenal] font-bold leading-tight" title={cat.name}>
                      {cat.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}

        

      </div>
    </div>
  );
};
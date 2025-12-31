export function bookARepairEmailTemplate(data: {
	name: string;
	email: string;
	phone: string;
	deviceType: string;
	issueType: string;
	description: string;
	date: string;
	time: string;
}) {
	return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Repair Request</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        color: #333;
        padding: 0;
        margin: 0;
      }
      .container {
        background: #ffffff;
        max-width: 600px;
        margin: 20px auto;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0,0,0,0.05);
      }
      .header {
        background: #007bff;
        color: white;
        text-align: center;
        padding: 20px;
      }
      .header h1 {
        margin: 0;
        font-size: 22px;
      }
      .content {
        padding: 20px;
        line-height: 1.5;
      }
      .info {
        margin-bottom: 15px;
      }
      .label {
        font-weight: bold;
        color: #007bff;
      }
      .footer {
        text-align: center;
        background: #f1f1f1;
        padding: 10px;
        font-size: 12px;
        color: #888;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>📱 New Repair Booking Request</h1>
      </div>
      <div class="content">
        <div class="info">
          <span class="label">Name:</span> ${data.name}
        </div>
        <div class="info">
          <span class="label">Email:</span> ${data.email}
        </div>
        <div class="info">
          <span class="label">Phone:</span> ${data.phone}
        </div>
        <div class="info">
          <span class="label">Device Type:</span> ${data.deviceType}
        </div>
        <div class="info">
          <span class="label">Issue Type:</span> ${data.issueType}
        </div>
        <div class="info">
          <span class="label">Description:</span> ${data.description}
        </div>
        <div class="info">
          <span class="label">Preferred Date:</span> ${data.date}
        </div>
        <div class="info">
          <span class="label">Preferred Time:</span> ${data.time}
        </div>
      </div>
      <div class="footer">
        Sent from your phone repair request form
      </div>
    </div>
  </body>
  </html>
`;
}

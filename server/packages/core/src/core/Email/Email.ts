import { Resend } from "resend";
//types
import { TransacionalEmailQueue, User as iUser } from "@prisma/client";

//external libs
import { render } from "@react-email/render";
import React from "react";
import Prisma from "../Prisma/Prisma.js";
import Logger from "../Logger/Logger.js";
import errors from "../../errors/errors.js";

const resend = new Resend(process.env.RESEND_API_TOKEN);

class Email {
  async sendTransacionalEmail(
    to: string,
    subject: string,
    body: React.JSX.Element,
    log = true,
  ) {
    const html = await render(body);

    const result = await resend.emails.send({
      from: `Neex Club © <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    if (result.error) {
      Logger.error({ result }, "Email error");
      throw new errors.InternalServerError("Cannot send email.");
    }

    if (log)
      Logger.info(
        { to, subject, id: result?.data?.id, result },
        `Email sent to ${to}`,
      );

    return result;
  }
}

export default new Email();

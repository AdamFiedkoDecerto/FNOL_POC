// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import cookieParser from 'cookie-parser'; //_splitter_
import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../services/SDBaseService'; //_splitter_
import { TracerService } from '../services/TracerService'; //_splitter_
import log from '../utils/Logger'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class send_email {
  private sdService = new SDBaseService();
  private tracerService = new TracerService();
  private app;
  private serviceBasePath: string;
  private generatedMiddlewares: Object;
  private serviceName: string;

  private globalTimers: any;
  private constructor(
    app,
    generatedeMiddlewares,
    routeCall,
    middlewareCall,
    globalTimers
  ) {
    this.serviceName = 'send_email';
    this.app = app;
    this.serviceBasePath = this.app.settings.base;
    this.generatedMiddlewares = generatedeMiddlewares;
    this.globalTimers = globalTimers;
  }

  static getInstance(
    app?,
    generatedeMiddlewares?,
    routeCall?,
    middlewareCall?,
    globalTimers?
  ) {
    if (!instance) {
      instance = new send_email(
        app,
        generatedeMiddlewares,
        routeCall,
        middlewareCall,
        globalTimers
      );
    }
    instance.mountCalls(routeCall, middlewareCall);
    return instance;
  }

  private mountCalls(routeCall, middlewareCall) {
    if (routeCall) {
      this.mountAllPaths();
      this.mountAllListeners();
    }
    if (middlewareCall) {
      this.generatedMiddlewares[this.serviceName] = {};
      this.mountAllMiddlewares();
      this.mountTimers();
    }
  }

  async mountAllListeners() {
    //append_listeners
  }

  async mountTimers() {
    //appendnew_flow_send_email_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: send_email');
    //appendnew_flow_send_email_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: send_email');

    this.app['post'](
      `${this.serviceBasePath}/sendEmail`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_lrDjONmbhhrkkBDS(bh, parentSpanInst);
          //appendnew_next_sd_EOFd16D5F8B4ahSc
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_EOFd16D5F8B4ahSc');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_send_email_HttpIn
  }
  //   service flows_send_email

  //appendnew_flow_send_email_start

  async sd_lrDjONmbhhrkkBDS(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_lrDjONmbhhrkkBDS',
      parentSpanInst
    );
    try {
      bh.local.resendBody = {
        from: 'FNOL POC <onboarding@resend.dev>',
        to: [bh.input.body.to],
        subject: bh.input.body.subject,
        html: bh.input.body.html_body,
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_37DtB5XgJ8t54G4o(bh, parentSpanInst);
      //appendnew_next_sd_lrDjONmbhhrkkBDS
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_lrDjONmbhhrkkBDS',
        spanInst,
        'sd_lrDjONmbhhrkkBDS'
      );
    }
  }

  async sd_37DtB5XgJ8t54G4o(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: 'https://api.resend.com/emails',
        timeout: 30000,
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer re_PGH9H4Jr_DUtFR7qTk5SGqCQRfKZ3NwdN',
        },
        followRedirects: true,
        cookies: undefined,
        authType: undefined,
        body: bh.local.resendBody,
        paytoqs: false,
        proxyConfig: undefined,
        tlsConfig: undefined,
        ret: 'json',
        params: {},
        username: undefined,
        password: undefined,
        token: undefined,
        useQuerystring: false,
      };
      requestOptions.rejectUnauthorized = false;
      requestOptions.tlsConfig = undefined;
      requestOptions.proxyConfig = undefined;
      let responseMsg: any = await this.sdService.httpRequest(
        requestOptions.url,
        requestOptions.timeout,
        requestOptions.method,
        requestOptions.headers,
        requestOptions.followRedirects,
        requestOptions.cookies,
        requestOptions.authType,
        requestOptions.body,
        requestOptions.paytoqs,
        requestOptions.proxyConfig,
        requestOptions.tlsConfig,
        requestOptions.ret,
        requestOptions.params,
        requestOptions.rejectUnauthorized,
        requestOptions.username,
        requestOptions.password,
        requestOptions.token
      );

      bh.local.response = responseMsg;
      bh = await this.sd_boopHZvanwfdcrtn(bh, parentSpanInst);
      //appendnew_next_sd_37DtB5XgJ8t54G4o
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_37DtB5XgJ8t54G4o');
    }
  }

  async sd_boopHZvanwfdcrtn(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_boopHZvanwfdcrtn',
      parentSpanInst
    );
    try {
      const payload = bh.local.response?.payload || {};
      bh.local.status = 200;

      if (payload.id) {
        bh.local.output = {
          success: true,
          email_id: payload.id,
          message: 'Email sent successfully',
        };
      } else {
        bh.local.output = {
          success: false,
          error: payload.message || 'Failed to send email',
          debug: bh.local.response,
        };
      }
      this.tracerService.sendData(spanInst, bh);
      await this.sd_tEpaq6SA8Osd7UN3(bh, parentSpanInst);
      //appendnew_next_sd_boopHZvanwfdcrtn
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_boopHZvanwfdcrtn',
        spanInst,
        'sd_boopHZvanwfdcrtn'
      );
    }
  }

  async sd_tEpaq6SA8Osd7UN3(bh, parentSpanInst) {
    try {
      bh.web.res.status(bh.local.status).send(bh.local.output);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_tEpaq6SA8Osd7UN3');
    }
  }

  async sd_G30dzc4AXlQxcZ88(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_G30dzc4AXlQxcZ88',
      parentSpanInst
    );
    try {
      bh.local.status = 500;
      bh.local.output = { error: 'Internal error' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_tEpaq6SA8Osd7UN3(bh, parentSpanInst);
      //appendnew_next_sd_G30dzc4AXlQxcZ88
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_G30dzc4AXlQxcZ88',
        spanInst,
        'sd_G30dzc4AXlQxcZ88'
      );
    }
  }

  //appendnew_node

  // error_handler_slot
  private async errorHandler(
    bh,
    e,
    src,
    parentSpanInst?,
    functionName?
  ): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    bh.errorFunName = functionName;
    this.tracerService.sendData(parentSpanInst, bh, true);
    if (
      false ||
      (await this.sd_hzhlx45iiuTYa2F7(bh, parentSpanInst))
      /*appendnew_next_Catch*/
    ) {
      return bh;
    } else {
      if (bh.web.next) {
        bh.web.next(e);
      } else {
        throw e;
      }
    }
  }
  async sd_hzhlx45iiuTYa2F7(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_G30dzc4AXlQxcZ88', 'sd_tEpaq6SA8Osd7UN3'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_G30dzc4AXlQxcZ88(bh, parentSpanInst);
    //appendnew_next_sd_hzhlx45iiuTYa2F7
    return true;
  }
  //appendnew_flow_send_email_Catch
}

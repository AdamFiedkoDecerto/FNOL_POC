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
export class check_case_details {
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
    this.serviceName = 'check_case_details';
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
      instance = new check_case_details(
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
    //appendnew_flow_check_case_details_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: check_case_details');
    //appendnew_flow_check_case_details_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: check_case_details');

    this.app['get'](
      `${this.serviceBasePath}/checkCaseDetails/:cid`,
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
          bh = await this.sd_bwh9ReiASqQfuija(bh, parentSpanInst);
          //appendnew_next_sd_DF6oH2aJ4O1X7iZG
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_DF6oH2aJ4O1X7iZG');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_check_case_details_HttpIn
  }
  //   service flows_check_case_details

  //appendnew_flow_check_case_details_start

  async sd_bwh9ReiASqQfuija(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_bwh9ReiASqQfuija',
      parentSpanInst
    );
    try {
      bh.local.url = `https://alpha-pt.neutrinos-apps.com/caseservice/case/instance/fetch`;
      const cid = Number(bh.input.params.cid);
      bh.local.body = {
        cid: cid,
        fetchTaskIfPresent: false,
        fetchSignalIfPresent: false,
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_oLpaTQoGhE9FhN1l(bh, parentSpanInst);
      //appendnew_next_sd_bwh9ReiASqQfuija
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_bwh9ReiASqQfuija',
        spanInst,
        'sd_bwh9ReiASqQfuija'
      );
    }
  }

  async sd_oLpaTQoGhE9FhN1l(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: bh.local.url,
        timeout: 30000,
        method: 'post',
        headers: {
          Authorization: 'Bearer eq7WTbQrFN7_6ShmQWKiNVgnsiGwXiASYMs3f-lwZC-',
        },
        followRedirects: true,
        cookies: undefined,
        authType: undefined,
        body: bh.local.body,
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

      bh.local.results = responseMsg;
      bh = await this.sd_KUgzyVrFuBlLbIAR(bh, parentSpanInst);
      //appendnew_next_sd_oLpaTQoGhE9FhN1l
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_oLpaTQoGhE9FhN1l');
    }
  }

  async sd_KUgzyVrFuBlLbIAR(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_KUgzyVrFuBlLbIAR',
      parentSpanInst
    );
    try {
      bh.local.status = 200;
      this.tracerService.sendData(spanInst, bh);
      await this.sd_UPoq84FKZZCEZueX(bh, parentSpanInst);
      //appendnew_next_sd_KUgzyVrFuBlLbIAR
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_KUgzyVrFuBlLbIAR',
        spanInst,
        'sd_KUgzyVrFuBlLbIAR'
      );
    }
  }

  async sd_UPoq84FKZZCEZueX(bh, parentSpanInst) {
    try {
      bh.web.res.status(bh.local.status).send(bh.local.results);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_UPoq84FKZZCEZueX');
    }
  }

  async sd_PpfN9CwDDPbpAh4o(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_PpfN9CwDDPbpAh4o',
      parentSpanInst
    );
    try {
      bh.local.status = 500;
      bh.local.results = { error: 'Internal error' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_UPoq84FKZZCEZueX(bh, parentSpanInst);
      //appendnew_next_sd_PpfN9CwDDPbpAh4o
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_PpfN9CwDDPbpAh4o',
        spanInst,
        'sd_PpfN9CwDDPbpAh4o'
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
      (await this.sd_n5Tg7TG30FzS02fz(bh, parentSpanInst))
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
  async sd_n5Tg7TG30FzS02fz(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_PpfN9CwDDPbpAh4o', 'sd_UPoq84FKZZCEZueX'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_PpfN9CwDDPbpAh4o(bh, parentSpanInst);
    //appendnew_next_sd_n5Tg7TG30FzS02fz
    return true;
  }
  //appendnew_flow_check_case_details_Catch
}

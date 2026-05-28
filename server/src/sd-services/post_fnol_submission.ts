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
import { GenericRDBMSOperations } from '../utils/ndefault-sql/ExecuteSql/GenericRDBMSOperations'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class post_fnol_submission {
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
    this.serviceName = 'post_fnol_submission';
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
      instance = new post_fnol_submission(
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
    //appendnew_flow_post_fnol_submission_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: post_fnol_submission');
    //appendnew_flow_post_fnol_submission_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: post_fnol_submission');

    this.app['post'](
      `${this.serviceBasePath}/fnolSubmission`,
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
          bh = await this.sd_qafdhGDC9rccRSHD(bh, parentSpanInst);
          //appendnew_next_sd_dSQXTgxQdHormmpu
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_dSQXTgxQdHormmpu');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_post_fnol_submission_HttpIn
  }
  //   service flows_post_fnol_submission

  //appendnew_flow_post_fnol_submission_start

  async sd_qafdhGDC9rccRSHD(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_qafdhGDC9rccRSHD',
      parentSpanInst
    );
    try {
      bh.local.query = `INSERT INTO fnol_submissions 
(accident_number, vehicle_sequence, claimant_national_id, claimant_name, mobile_number, email, iban, status)
VALUES 
('${bh.input.body.accidentNumber}', '${bh.input.body.vehicleSequence}', '${bh.input.body.claimantNationalId}', '${bh.input.body.claimantName}', '${bh.input.body.mobileNumber}', '${bh.input.body.email}', '${bh.input.body.iban}', 'SUBMITTED')
RETURNING 
    id,
    accident_number AS "accidentNumber",
    vehicle_sequence AS "vehicleSequence",
    claimant_national_id AS "claimantNationalId",
    claimant_name AS "claimantName",
    mobile_number AS "mobileNumber",
    email,
    iban,
    status,
    submitted_at AS "submittedAt"`;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_XpaiH0VHB3RndIqX(bh, parentSpanInst);
      //appendnew_next_sd_qafdhGDC9rccRSHD
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_qafdhGDC9rccRSHD',
        spanInst,
        'sd_qafdhGDC9rccRSHD'
      );
    }
  }

  async sd_XpaiH0VHB3RndIqX(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_XpaiH0VHB3RndIqX',
      parentSpanInst
    );
    try {
      let configObj = this.sdService.getConfigObj(
        'db-config',
        'sd_yoN4ho2PiMhoUiqx'
      );
      let connectionName;
      if (
        configObj &&
        configObj.hasOwnProperty('dbOption') &&
        configObj.dbOption.hasOwnProperty('name')
      ) {
        connectionName = configObj.dbOption.name;
      } else {
        throw new Error('Cannot find the selected config name');
      }
      let params = undefined;
      params = params ? params : [];
      bh.local.queryResults = await new GenericRDBMSOperations().executeSQL(
        connectionName,
        bh.local.query,
        params
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_xO1oTHHycGTWLINA(bh, parentSpanInst);
      //appendnew_next_sd_XpaiH0VHB3RndIqX
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_XpaiH0VHB3RndIqX',
        spanInst,
        'sd_XpaiH0VHB3RndIqX'
      );
    }
  }

  async sd_xO1oTHHycGTWLINA(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_xO1oTHHycGTWLINA',
      parentSpanInst
    );
    try {
      bh.local.status = 200;
      bh.local.results = { status: 'FNOL created' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_aRgN3mbPvGpC1HQ2(bh, parentSpanInst);
      //appendnew_next_sd_xO1oTHHycGTWLINA
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_xO1oTHHycGTWLINA',
        spanInst,
        'sd_xO1oTHHycGTWLINA'
      );
    }
  }

  async sd_aRgN3mbPvGpC1HQ2(bh, parentSpanInst) {
    try {
      bh.web.res.status(bh.local.status).send(bh.local.results);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_aRgN3mbPvGpC1HQ2');
    }
  }

  async sd_bDp8EUTAsYcF8JAm(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_bDp8EUTAsYcF8JAm',
      parentSpanInst
    );
    try {
      bh.local.status = 500;
      bh.local.results = { error: 'Internal error' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_aRgN3mbPvGpC1HQ2(bh, parentSpanInst);
      //appendnew_next_sd_bDp8EUTAsYcF8JAm
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_bDp8EUTAsYcF8JAm',
        spanInst,
        'sd_bDp8EUTAsYcF8JAm'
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
      (await this.sd_8k2nFWDtxTULyHTf(bh, parentSpanInst))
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
  async sd_8k2nFWDtxTULyHTf(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_bDp8EUTAsYcF8JAm', 'sd_aRgN3mbPvGpC1HQ2'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_bDp8EUTAsYcF8JAm(bh, parentSpanInst);
    //appendnew_next_sd_8k2nFWDtxTULyHTf
    return true;
  }
  //appendnew_flow_post_fnol_submission_Catch
}

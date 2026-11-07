import { Client } from "@rootsdk/server-app";
import { EchoRequest, EchoResponse } from "@speedruncompetition/gen-shared";
import { EchoServiceBase } from "@speedruncompetition/gen-server";
export declare class EchoService extends EchoServiceBase {
    echo(request: EchoRequest, client: Client): Promise<EchoResponse>;
}
export declare const echoService: EchoService;

import { Component } from './vendor/htm-preact.js';

// Screens keep the canvas logic: renderVals() returns the values, __tpl draws them.
export class DCLogic extends Component {
  render() {
    return this.__tpl(this.renderVals());
  }
}

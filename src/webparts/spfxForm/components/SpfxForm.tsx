import * as React from 'react';
// import styles from './SpfxForm.module.scss';
import type { ISpfxFormProps } from './ISpfxFormProps';
// import { escape } from '@microsoft/sp-lodash-subset';
import { PrimaryButton,TextField ,Dropdown, ChoiceGroup} from '@fluentui/react';
const SpfxForm:React.FC<ISpfxFormProps>=(props)=>{
  return(
    <>
    {/* Primary button vs html button */}
    <PrimaryButton text="Save" iconProps={{iconName:'save'}} onClick={()=>alert('I am save button')}/>&nbsp;&nbsp;&nbsp;
      <button >HTML Button</button>
      {/* form design */}
      <form>
        <TextField label='Full Name'
        type='text'
        placeholder='Enter your full name'
required={true}
        />
        {/* Email Text Field */}
        <TextField label='Email Address'
        type='email'
        placeholder='Enter your email address'
        iconProps={{iconName:'mail'}}
        />
        {/* Password textfield */}
        <TextField label='Password'
        type='Password'
        canRevealPassword={true}
        />
        {/* Attachment */}
        <TextField label='Attachement'
        type='file'
        
        />
        {/* Mulitline text */}
        <TextField label='Notes'
        type='text'
        multiline={true}
        rows={5}
        placeholder='Enter your notes here...'
        iconProps={{iconName:'note'}}
        />
        {/* Dropdown */}
        <Dropdown
        label='Department'
        placeholder='--select--'
        options={[
          {key:'hr',text:'HR'},
          {key:'it',text:'IT'},
          {key:'finance',text:'Finance'},
          {key:'marketing',text:'Marketing'}
        ]}
        />
        {/* mutliselect dropdown */}
        <Dropdown
        label="Skills"
        placeholder='--select skills--'
        options={[
          {key:'javascript',text:'JavaScript'},
          {key:'reactjs',text:'ReactJS'},
          {key:'spfx',text:'SPFX'},
        ]}
        multiSelect
        />
        {/* Radio button */}

        <ChoiceGroup
        label='Gender'
        options={[
          {key:'Male',text:'Male'},
          {key:'Female',text:'Female'}
        ]}
        />
       
      </form>


    </>
  )
}
export default SpfxForm;
